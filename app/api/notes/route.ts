import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAuth(request)

    // Get all notes for the current tenant
    const notes = await prisma.note.findMany({
      where: {
        tenantId: auth.tenantId
      },
      include: {
        user: {
          select: {
            id: true,
            email: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ notes })

  } catch (error: unknown) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    console.error('Get notes error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAuth(request)
    const { title, content } = await request.json()

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      )
    }

    if (auth.role !== 'admin' && auth.role !== 'member') {
      return NextResponse.json(
        { error: 'Insufficient permissions' },
        { status: 403 }
      )
    }


    const tenant = await prisma.tenant.findUnique({
      where: { id: auth.tenantId },
      include: {
        _count: {
          select: { notes: true }
        }
      }
    })

    if (!tenant) {
      return NextResponse.json(
        { error: 'Tenant not found' },
        { status: 404 }
      )
    }


    if (tenant.plan === 'free' && tenant._count.notes >= tenant.noteLimit) {
      return NextResponse.json(
        { 
          error: 'Note limit reached',
          message: `Free plan is limited to ${tenant.noteLimit} notes. Upgrade to Pro for unlimited notes.`,
          needsUpgrade: true 
        },
        { status: 403 }
      )
    }

    // Create note
    const note = await prisma.note.create({
      data: {
        title,
        content,
        userId: auth.userId,
        tenantId: auth.tenantId
      },
      include: {
        user: {
          select: {
            id: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({ 
      message: 'Note created successfully',
      note 
    }, { status: 201 })

  } catch (error: unknown) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    console.error('Create note error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}