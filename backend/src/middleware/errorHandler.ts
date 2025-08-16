import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { Prisma } from '@prisma/client'

export interface AppError extends Error {
  statusCode?: number
  isOperational?: boolean
}

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let error = { ...err }
  error.message = err.message

  // Log error for debugging
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    body: req.body,
    params: req.params,
    query: req.query,
    user: (req as any).user?.id
  })

  // Zod validation errors
  if (err instanceof ZodError) {
    const statusCode = 400
    const message = 'Validation Error'
    const errors = err.errors.map(error => ({
      field: error.path.join('.'),
      message: error.message,
      code: error.code
    }))

    return res.status(statusCode).json({
      success: false,
      error: message,
      details: errors,
      statusCode
    })
  }

  // Prisma errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case 'P2002':
        error.message = 'Duplicate field value entered'
        break
      case 'P2014':
        error.message = 'Invalid ID provided'
        break
      case 'P2003':
        error.message = 'Invalid input data'
        break
      case 'P2025':
        error.message = 'Record not found'
        break
      default:
        error.message = 'Database operation failed'
    }
    const statusCode = 400
    return res.status(statusCode).json({
      success: false,
      error: error.message,
      statusCode
    })
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    error.message = 'Invalid data provided'
    const statusCode = 400
    return res.status(statusCode).json({
      success: false,
      error: error.message,
      statusCode
    })
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error.message = 'Invalid token'
    const statusCode = 401
    return res.status(statusCode).json({
      success: false,
      error: error.message,
      statusCode
    })
  }

  if (err.name === 'TokenExpiredError') {
    error.message = 'Token expired'
    const statusCode = 401
    return res.status(statusCode).json({
      success: false,
      error: error.message,
      statusCode
    })
  }

  // Cast error (MongoDB ObjectId)
  if (err.name === 'CastError') {
    error.message = 'Resource not found'
    const statusCode = 404
    return res.status(statusCode).json({
      success: false,
      error: error.message,
      statusCode
    })
  }

  // Default error
  const statusCode = (error as AppError).statusCode || 500
  const message = error.message || 'Server Error'

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    statusCode
  })
}

export const createError = (message: string, statusCode: number = 500): AppError => {
  const error = new Error(message) as AppError
  error.statusCode = statusCode
  error.isOperational = true
  return error
}

export const notFound = (resource: string = 'Resource') => {
  return createError(`${resource} not found`, 404)
}

export const badRequest = (message: string = 'Bad request') => {
  return createError(message, 400)
}

export const unauthorized = (message: string = 'Unauthorized') => {
  return createError(message, 401)
}

export const forbidden = (message: string = 'Forbidden') => {
  return createError(message, 403)
}

export const conflict = (message: string = 'Conflict') => {
  return createError(message, 409)
}
