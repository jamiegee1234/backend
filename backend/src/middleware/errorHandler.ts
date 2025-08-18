import { Request, Response, NextFunction } from 'express'

export interface AppError extends Error {
  statusCode: number
  isOperational: boolean
}

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err)

  // Default error values
  let statusCode = 500
  let message = 'Internal Server Error'

  // Handle different types of errors
  if ('statusCode' in err) {
    statusCode = err.statusCode
    message = err.message
  } else if (err.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation Error'
  } else if (err.name === 'CastError') {
    statusCode = 400
    message = 'Invalid ID format'
  } else if (err.name === 'MongoError' && (err as any).code === 11000) {
    statusCode = 400
    message = 'Duplicate field value'
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found`
  })
}

export const createError = (message: string, statusCode: number = 500): AppError => {
  const error = new Error(message) as AppError
  error.statusCode = statusCode
  error.isOperational = true
  return error
}

export const notFound = (resource: string): AppError => {
  return createError(`${resource} not found`, 404)
}

export const unauthorized = (message: string = 'Unauthorized'): AppError => {
  return createError(message, 401)
}

export const forbidden = (message: string = 'Forbidden'): AppError => {
  return createError(message, 403)
}