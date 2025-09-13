import { SignJWT, jwtVerify } from 'jose'
import { NextRequest } from 'next/server'

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')

export interface JWTPayload {
  userId: string
  email: string
  role: string
  tenantId: string
  tenantSlug: string
  [key: string]: unknown
}

export async function signToken(payload: JWTPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(secret)
}

export async function verifyToken(token: string): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, secret)
  return payload as unknown as JWTPayload
}

export async function getAuthFromRequest(request: NextRequest): Promise<JWTPayload | null> {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null
    }

    const token = authHeader.substring(7)
    return await verifyToken(token)
  } catch (error) {
    return null
  }
}

export async function requireAuth(request: NextRequest): Promise<JWTPayload> {
  const auth = await getAuthFromRequest(request)
  if (!auth) {
    throw new Error('Unauthorized')
  }
  return auth
}

export async function requireRole(request: NextRequest, requiredRole: string): Promise<JWTPayload> {
  const auth = await requireAuth(request)
  if (auth.role !== requiredRole) {
    throw new Error('Insufficient permissions')
  }
  return auth
}