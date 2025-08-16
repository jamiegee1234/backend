import { Request, Response, NextFunction } from 'express'
import { AnyZodSchema, ZodError } from 'zod'

export const validateRequest = (schema: AnyZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate request body, query, and params
      const validatedData = await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params
      })

      // Replace request data with validated data
      req.body = validatedData.body || req.body
      req.query = validatedData.query || req.query
      req.params = validatedData.params || req.params

      next()
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code
          })),
          statusCode: 400
        })
      }
      next(error)
    }
  }
}

// Middleware for validating only request body
export const validateBody = (schema: AnyZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedBody = await schema.parseAsync(req.body)
      req.body = validatedBody
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code
          })),
          statusCode: 400
        })
      }
      next(error)
    }
  }
}

// Middleware for validating only query parameters
export const validateQuery = (schema: AnyZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedQuery = await schema.parseAsync(req.query)
      req.query = validatedQuery
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code
          })),
          statusCode: 400
        })
      }
      next(error)
    }
  }
}

// Middleware for validating only URL parameters
export const validateParams = (schema: AnyZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedParams = await schema.parseAsync(req.params)
      req.params = validatedParams
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code
          })),
          statusCode: 400
        })
      }
      next(error)
    }
  }
}
