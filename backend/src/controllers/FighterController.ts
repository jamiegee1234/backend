import { Request, Response } from 'express'
import { FighterService } from '../services/FighterService'

export class FighterController {
  private fighterService: FighterService

  constructor() {
    this.fighterService = new FighterService()
  }

  // GET /api/fighters - Get all fighters with pagination and filters
  getFighters = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1
      const limit = parseInt(req.query.limit as string) || 20
      const filters = {
        weightClass: req.query.weightClass as string,
        nationality: req.query.nationality as string,
        isActive: req.query.isActive ? req.query.isActive === 'true' : undefined,
        isRetired: req.query.isRetired ? req.query.isRetired === 'true' : undefined,
        minAge: req.query.minAge ? parseInt(req.query.minAge as string) : undefined,
        maxAge: req.query.maxAge ? parseInt(req.query.maxAge as string) : undefined,
        minMorale: req.query.minMorale ? parseInt(req.query.minMorale as string) : undefined,
        maxMorale: req.query.maxMorale ? parseInt(req.query.maxMorale as string) : undefined
      }

      // Remove undefined values
      Object.keys(filters).forEach(key => {
        if ((filters as any)[key] === undefined) {
          delete (filters as any)[key]
        }
      })

      const result = await this.fighterService.getFighters(filters as any, page, limit)
      
      res.json({
        success: true,
        ...result
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch fighters'
      })
    }
  }

  // GET /api/fighters/search - Search fighters
  searchFighters = async (req: Request, res: Response) => {
    try {
      const search = req.query.q as string || ''
      const page = parseInt(req.query.page as string) || 1
      const limit = parseInt(req.query.limit as string) || 20
      const sortBy = req.query.sortBy as string || 'name'
      const sortOrder = (req.query.sortOrder as string) || 'asc'

      const result = await this.fighterService.searchFighters(search, {
        page,
        limit,
        sortBy,
        sortOrder: sortOrder as 'asc' | 'desc'
      })
      
      res.json({
        success: true,
        ...result
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to search fighters'
      })
    }
  }

  // GET /api/fighters/:id - Get fighter by ID
  getFighterById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params
      if (!id) {
        res.status(400).json({ success: false, error: 'Fighter ID is required' })
        return
      }
      
      const fighter = await this.fighterService.getFighterById(id)
      
      if (!fighter) {
        res.status(404).json({ success: false, error: 'Fighter not found' })
        return
      }

      res.json({
        success: true,
        data: fighter
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch fighter'
      })
    }
  }

  // POST /api/fighters - Create new fighter
  createFighter = async (req: Request, res: Response) => {
    try {
      const fighterData = req.body
      const fighter = await this.fighterService.createFighter(fighterData)
      
      res.status(201).json({
        success: true,
        data: fighter,
        message: 'Fighter created successfully'
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to create fighter'
      })
    }
  }

  // PUT /api/fighters/:id - Update fighter
  updateFighter = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params
      if (!id) {
        res.status(400).json({ success: false, error: 'Fighter ID is required' })
        return
      }
      
      const updateData = req.body
      const fighter = await this.fighterService.updateFighter(id, updateData)
      
      if (!fighter) {
        res.status(404).json({ success: false, error: 'Fighter not found' })
        return
      }

      res.json({
        success: true,
        data: fighter,
        message: 'Fighter updated successfully'
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to update fighter'
      })
    }
  }

  // GET /api/fighters/active - Get active fighters
  getActiveFighters = async (req: Request, res: Response) => {
    try {
      const fighters = await this.fighterService.getActiveFighters()
      
      res.json({
        success: true,
        data: fighters
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch active fighters'
      })
    }
  }

  // GET /api/fighters/retired - Get retired fighters
  getRetiredFighters = async (req: Request, res: Response) => {
    try {
      const fighters = await this.fighterService.getRetiredFighters()
      
      res.json({
        success: true,
        data: fighters
      })
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch retired fighters'
      })
    }
  }
}