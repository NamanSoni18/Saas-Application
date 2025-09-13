import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireRole } from '@/lib/auth'

interface RouteParams {
  params: Promise<{
    slug: string
  }>
}

export async function POST(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const auth = await requireRole(request, 'admin')
    const { slug } = await params

    if (auth.tenantSlug !== slug) {
      return NextResponse.json(
        { error: 'Unauthorized - Admin can only upgrade their own tenant' },
        { status: 403 }
      )
    }

    // Find the tenant
    const tenant = await prisma.tenant.findUnique({
      where: { slug }
    })

    if (!tenant) {
      return NextResponse.json(
        { error: 'Tenant not found' },
        { status: 404 }
      )
    }

    // Check if already on pro plan
    if (tenant.plan === 'pro') {
      return NextResponse.json(
        { message: 'Tenant is already on Pro plan', tenant },
        { status: 200 }
      )
    }

    // Upgrade tenant to pro plan
    const updatedTenant = await prisma.tenant.update({
      where: { slug },
      data: {
        plan: 'pro',
        noteLimit: -1
      }
    })

    return NextResponse.json({
      message: 'Tenant successfully upgraded to Pro plan',
      tenant: {
        id: updatedTenant.id,
        name: updatedTenant.name,
        slug: updatedTenant.slug,
        plan: updatedTenant.plan,
        noteLimit: updatedTenant.noteLimit
      }
    })

  } catch (error: unknown) {
    if (error instanceof Error) {
      if (error.message === 'Unauthorized') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
      
      if (error.message === 'Insufficient permissions') {
        return NextResponse.json(
          { error: 'Only admins can upgrade tenant subscriptions' },
          { status: 403 }
        )
      }
    }
    
    console.error('Upgrade tenant error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}