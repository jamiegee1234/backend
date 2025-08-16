import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { UserRole } from '../types'
import { createError, unauthorized, forbidden } from './errorHandler'

// Extend Express Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string
        email: string
        username: string
        role: UserRole
      }
    }
  }
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw unauthorized('Access token required')
    }

    const token = authHeader.substring(7) // Remove 'Bearer ' prefix

    if (!process.env.JWT_SECRET) {
      throw createError('JWT secret not configured', 500)
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET) as any
      
      if (!decoded.id || !decoded.email || !decoded.role) {
        throw unauthorized('Invalid token payload')
      }

      req.user = {
        id: decoded.id,
        email: decoded.email,
        username: decoded.username,
        role: decoded.role
      }

      next()
    } catch (jwtError) {
      if (jwtError instanceof jwt.TokenExpiredError) {
        throw unauthorized('Token expired')
      } else if (jwtError instanceof jwt.JsonWebTokenError) {
        throw unauthorized('Invalid token')
      } else {
        throw unauthorized('Token verification failed')
      }
    }
  } catch (error) {
    next(error)
  }
}

export const requireRole = (roles: UserRole | UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw unauthorized('Authentication required')
      }

      const allowedRoles = Array.isArray(roles) ? roles : [roles]
      
      if (!allowedRoles.includes(req.user.role)) {
        throw forbidden(`Access denied. Required roles: ${allowedRoles.join(', ')}`)
      }

      next()
    } catch (error) {
      next(error)
    }
  }
}

export const requireAdmin = requireRole(UserRole.ADMIN)
export const requirePromoter = requireRole([UserRole.ADMIN, UserRole.PROMOTER])
export const requireFighter = requireRole([UserRole.ADMIN, UserRole.PROMOTER, UserRole.FIGHTER])

export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      // No token provided, continue without user
      return next()
    }

    const token = authHeader.substring(7)

    if (!process.env.JWT_SECRET) {
      return next()
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET) as any
      
      if (decoded.id && decoded.email && decoded.role) {
        req.user = {
          id: decoded.id,
          email: decoded.email,
          username: decoded.username,
          role: decoded.role
        }
      }
    } catch (jwtError) {
      // Token is invalid, but we don't throw an error for optional auth
      // Just continue without setting req.user
    }

    next()
  } catch (error) {
    next(error)
  }
}

export const validateOwnership = (resourceUserId: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw unauthorized('Authentication required')
      }

      // Admins and promoters can access all resources
      if (req.user.role === UserRole.ADMIN || req.user.role === UserRole.PROMOTER) {
        return next()
      }

      // Fighters can only access their own resources
      if (req.user.role === UserRole.FIGHTER && req.user.id === resourceUserId) {
        return next()
      }

      throw forbidden('Access denied. You can only access your own resources')
    } catch (error) {
      next(error)
    }
  }
}

export const validateEventAccess = (eventId: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw unauthorized('Authentication required')
      }

      // Admins and promoters can access all events
      if (req.user.role === UserRole.ADMIN || req.user.role === UserRole.PROMOTER) {
        return next()
      }

      // TODO: Check if fighter is participating in the event
      // This would require a database query to check EventFighter table
      // For now, we'll allow fighters to access event details
      if (req.user.role === UserRole.FIGHTER) {
        return next()
      }

      // Observers can view public event information
      if (req.user.role === UserRole.OBSERVER) {
        return next()
      }

      throw forbidden('Access denied to this event')
    } catch (error) {
      next(error)
    }
  }
}
