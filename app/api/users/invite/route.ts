import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { jwtVerify } from 'jose'

const prisma = new PrismaClient()
const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')

async function verifyToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }

  try {
    const token = authHeader.substring(7)
    const { payload } = await jwtVerify(token, secret)
    return payload as { userId: string; userEmail: string; tenantId: string; role: string }
  } catch (error) {
    return null
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const tokenPayload = await verifyToken(request)
    if (!tokenPayload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (tokenPayload.role !== 'admin') {
      return NextResponse.json({ error: 'Only admins can invite users' }, { status: 403 })
    }

    const body = await request.json()
    const { email, role = 'member', password } = body


    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' }, 
        { status: 400 }
      )
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' }, 
        { status: 400 }
      )
    }

    if (role !== 'admin' && role !== 'member') {
      return NextResponse.json(
        { error: 'Role must be either "admin" or "member"' }, 
        { status: 400 }
      )
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' }, 
        { status: 400 }
      )
    }
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'A user with this email already exists' }, 
        { status: 409 }
      )
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create new user
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role,
        tenantId: tokenPayload.tenantId,
      },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        tenant: {
          select: {
            name: true,
            slug: true
          }
        }
      }
    })

    return NextResponse.json({
      message: 'User invited successfully',
      user: newUser
    }, { status: 201 })

  } catch (error) {
    console.error('User invitation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}