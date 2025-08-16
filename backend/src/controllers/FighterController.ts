import { Request, Response } from 'express'
import { FighterService } from '../services/FighterService'
import { NotificationService } from '../services/NotificationService'
import { createError, notFound, badRequest } from '../middleware/errorHandler'
import { FighterFilters, CreateFighterRequest, UpdateFighterRequest } from '../types'

export class FighterController {
  private fighterService: FighterService
  private notificationService: NotificationService

  constructor() {
    this.fighterService = new FighterService()
    this.notificationService = new NotificationService()
  }

  // GET /api/fighters - List all fighters with filtering and pagination
  getFighters = async (req: Request, res: Response) => {
    try {
      const filters: FighterFilters = req.query as any
      const result = await this.fighterService.getFighters(filters)
      
      res.status(200).json({
        success: true,
        data: result.data,
        pagination: result.pagination
      })
    } catch (error) {
      throw createError('Failed to fetch fighters', 500)
    }
  }

  // GET /api/fighters/search - Search fighters
  searchFighters = async (req: Request, res: Response) => {
    try {
      const { search, page, limit, sortBy, sortOrder } = req.query as any
      const result = await this.fighterService.searchFighters(search, { page, limit, sortBy, sortOrder })
      
      res.status(200).json({
        success: true,
        data: result.data,
        pagination: result.pagination
      })
    } catch (error) {
      throw createError('Failed to search fighters', 500)
    }
  }

  // GET /api/fighters/:id - Get fighter by ID
  getFighterById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const fighter = await this.fighterService.getFighterById(id)
      
      if (!fighter) {
        throw notFound('Fighter')
      }

      res.status(200).json({
        success: true,
        data: fighter
      })
    } catch (error) {
      throw error
    }
  }

  // GET /api/fighters/:id/profile - Get detailed fighter profile
  getFighterProfile = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const profile = await this.fighterService.getFighterProfile(id)
      
      if (!profile) {
        throw notFound('Fighter profile')
      }

      res.status(200).json({
        success: true,
        data: profile
      })
    } catch (error) {
      throw error
    }
  }

  // GET /api/fighters/:id/medical-history - Get fighter's medical history
  getFighterMedicalHistory = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const medicalHistory = await this.fighterService.getFighterMedicalHistory(id)
      
      res.status(200).json({
        success: true,
        data: medicalHistory
      })
    } catch (error) {
      throw createError('Failed to fetch medical history', 500)
    }
  }

  // GET /api/fighters/:id/events - Get fighter's event history
  getFighterEvents = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const events = await this.fighterService.getFighterEvents(id)
      
      res.status(200).json({
        success: true,
        data: events
      })
    } catch (error) {
      throw createError('Failed to fetch fighter events', 500)
    }
  }

  // GET /api/fighters/:id/attributes - Get fighter's attributes
  getFighterAttributes = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const attributes = await this.fighterService.getFighterAttributes(id)
      
      if (!attributes) {
        throw notFound('Fighter attributes')
      }

      res.status(200).json({
        success: true,
        data: attributes
      })
    } catch (error) {
      throw error
    }
  }

  // GET /api/fighters/:id/team - Get fighter's team information
  getFighterTeam = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const team = await this.fighterService.getFighterTeam(id)
      
      if (!team) {
        throw notFound('Fighter team')
      }

      res.status(200).json({
        success: true,
        data: team
      })
    } catch (error) {
      throw error
    }
  }

  // POST /api/fighters - Create a new fighter
  createFighter = async (req: Request, res: Response) => {
    try {
      const fighterData: CreateFighterRequest = req.body
      const fighter = await this.fighterService.createFighter(fighterData)
      
      // Create notification for new fighter
      await this.notificationService.createNotification({
        message: `New fighter "${fighter.name}" has been added to the roster`,
        title: 'New Fighter Added',
        type: 'SYSTEM_ALERT',
        priority: 'MEDIUM'
      })

      res.status(201).json({
        success: true,
        data: fighter,
        message: 'Fighter created successfully'
      })
    } catch (error) {
      throw error
    }
  }

  // PUT /api/fighters/:id - Update fighter information
  updateFighter = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const updateData: UpdateFighterRequest = req.body
      const fighter = await this.fighterService.updateFighter(id, updateData)
      
      if (!fighter) {
        throw notFound('Fighter')
      }

      res.status(200).json({
        success: true,
        data: fighter,
        message: 'Fighter updated successfully'
      })
    } catch (error) {
      throw error
    }
  }

  // PATCH /api/fighters/:id/morale - Update fighter morale
  updateFighterMorale = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const { morale } = req.body
      
      if (morale < 1 || morale > 100) {
        throw badRequest('Morale must be between 1 and 100')
      }

      const fighter = await this.fighterService.updateFighterMorale(id, morale)
      
      if (!fighter) {
        throw notFound('Fighter')
      }

      // Create notification for morale change
      if (morale < 30) {
        await this.notificationService.createNotification({
          message: `Fighter "${fighter.name}" has low morale (${morale})`,
          title: 'Low Fighter Morale',
          type: 'TRAINER_WARNING',
          priority: 'HIGH',
          linkedFighter: id
        })
      }

      res.status(200).json({
        success: true,
        data: fighter,
        message: 'Fighter morale updated successfully'
      })
    } catch (error) {
      throw error
    }
  }

  // PATCH /api/fighters/:id/attributes - Update fighter attributes
  updateFighterAttributes = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const attributes = req.body
      const fighter = await this.fighterService.updateFighterAttributes(id, attributes)
      
      if (!fighter) {
        throw notFound('Fighter')
      }

      res.status(200).json({
        success: true,
        data: fighter,
        message: 'Fighter attributes updated successfully'
      })
    } catch (error) {
      throw error
    }
  }

  // PATCH /api/fighters/:id/team - Update fighter team
  updateFighterTeam = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const teamData = req.body
      const team = await this.fighterService.updateFighterTeam(id, teamData)
      
      if (!team) {
        throw notFound('Fighter team')
      }

      res.status(200).json({
        success: true,
        data: team,
        message: 'Fighter team updated successfully'
      })
    } catch (error) {
      throw error
    }
  }

  // DELETE /api/fighters/:id - Soft delete fighter (set as retired)
  retireFighter = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const fighter = await this.fighterService.retireFighter(id)
      
      if (!fighter) {
        throw notFound('Fighter')
      }

      // Create notification for fighter retirement
      await this.notificationService.createNotification({
        message: `Fighter "${fighter.name}" has retired from competition`,
        title: 'Fighter Retired',
        type: 'SYSTEM_ALERT',
        priority: 'MEDIUM',
        linkedFighter: id
      })

      res.status(200).json({
        success: true,
        data: fighter,
        message: 'Fighter retired successfully'
      })
    } catch (error) {
      throw error
    }
  }

  // POST /api/fighters/:id/activate - Reactivate a retired fighter
  activateFighter = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const fighter = await this.fighterService.activateFighter(id)
      
      if (!fighter) {
        throw notFound('Fighter')
      }

      // Create notification for fighter reactivation
      await this.notificationService.createNotification({
        message: `Fighter "${fighter.name}" has returned from retirement`,
        title: 'Fighter Reactivated',
        type: 'SYSTEM_ALERT',
        priority: 'MEDIUM',
        linkedFighter: id
      })

      res.status(200).json({
        success: true,
        data: fighter,
        message: 'Fighter reactivated successfully'
      })
    } catch (error) {
      throw error
    }
  }

  // GET /api/fighters/weight-class/:weightClass - Get fighters by weight class
  getFightersByWeightClass = async (req: Request, res: Response) => {
    try {
      const { weightClass } = req.params
      const fighters = await this.fighterService.getFightersByWeightClass(weightClass)
      
      res.status(200).json({
        success: true,
        data: fighters
      })
    } catch (error) {
      throw createError('Failed to fetch fighters by weight class', 500)
    }
  }

  // GET /api/fighters/nationality/:nationality - Get fighters by nationality
  getFightersByNationality = async (req: Request, res: Response) => {
    try {
      const { nationality } = req.params
      const fighters = await this.fighterService.getFightersByNationality(nationality)
      
      res.status(200).json({
        success: true,
        data: fighters
      })
    } catch (error) {
      throw createError('Failed to fetch fighters by nationality', 500)
    }
  }

  // GET /api/fighters/active - Get only active fighters
  getActiveFighters = async (req: Request, res: Response) => {
    try {
      const fighters = await this.fighterService.getActiveFighters()
      
      res.status(200).json({
        success: true,
        data: fighters
      })
    } catch (error) {
      throw createError('Failed to fetch active fighters', 500)
    }
  }

  // GET /api/fighters/retired - Get only retired fighters
  getRetiredFighters = async (req: Request, res: Response) => {
    try {
      const fighters = await this.fighterService.getRetiredFighters()
      
      res.status(200).json({
        success: true,
        data: fighters
      })
    } catch (error) {
      throw createError('Failed to fetch retired fighters', 500)
    }
  }

  // GET /api/fighters/top/:limit - Get top fighters by various criteria
  getTopFighters = async (req: Request, res: Response) => {
    try {
      const { limit } = req.params
      const { criteria, weightClass } = req.query as any
      const fighters = await this.fighterService.getTopFighters(parseInt(limit), criteria, weightClass)
      
      res.status(200).json({
        success: true,
        data: fighters
      })
    } catch (error) {
      throw createError('Failed to fetch top fighters', 500)
    }
  }

  // POST /api/fighters/bulk-create - Create multiple fighters at once
  createBulkFighters = async (req: Request, res: Response) => {
    try {
      const { fighters } = req.body
      const createdFighters = await this.fighterService.createBulkFighters(fighters)
      
      res.status(201).json({
        success: true,
        data: createdFighters,
        message: `${createdFighters.length} fighters created successfully`
      })
    } catch (error) {
      throw error
    }
  }

  // POST /api/fighters/:id/duplicate - Duplicate a fighter (for testing)
  duplicateFighter = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const duplicatedFighter = await this.fighterService.duplicateFighter(id)
      
      if (!duplicatedFighter) {
        throw notFound('Fighter to duplicate')
      }

      res.status(201).json({
        success: true,
        data: duplicatedFighter,
        message: 'Fighter duplicated successfully'
      })
    } catch (error) {
      throw error
    }
  }
}
