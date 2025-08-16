import prisma from '../lib/prisma'
import { 
  Fighter, 
  FighterFilters, 
  CreateFighterRequest, 
  UpdateFighterRequest,
  PaginatedResponse 
} from '../types'
import { createError, notFound } from '../middleware/errorHandler'

export class FighterService {
  async getFighters(filters: FighterFilters): Promise<PaginatedResponse<Fighter>> {
    try {
      const { page = 1, limit = 20, ...filterOptions } = filters
      const skip = (page - 1) * limit

      // Build where clause for filtering
      const where: any = {}
      
      if (filterOptions.weightClass) {
        where.weightClass = filterOptions.weightClass
      }
      
      if (filterOptions.nationality) {
        where.nationality = filterOptions.nationality
      }
      
      if (filterOptions.isActive !== undefined) {
        where.isActive = filterOptions.isActive
      }
      
      if (filterOptions.isRetired !== undefined) {
        where.isRetired = filterOptions.isRetired
      }
      
      if (filterOptions.minAge || filterOptions.maxAge) {
        where.age = {}
        if (filterOptions.minAge) where.age.gte = filterOptions.minAge
        if (filterOptions.maxAge) where.age.lte = filterOptions.maxAge
      }
      
      if (filterOptions.minMorale || filterOptions.maxMorale) {
        where.morale = {}
        if (filterOptions.minMorale) where.morale.gte = filterOptions.minMorale
        if (filterOptions.maxMorale) where.morale.lte = filterOptions.maxMorale
      }

      // Get total count for pagination
      const total = await prisma.fighter.count({ where })
      
      // Get fighters with pagination
      const fighters = await prisma.fighter.findMany({
        where,
        include: {
          attributes: true,
          team: true,
          medicalHistory: {
            orderBy: { date: 'desc' },
            take: 5 // Limit to recent 5 records
          },
          events: {
            include: {
              event: true
            },
            orderBy: { createdAt: 'desc' },
            take: 10 // Limit to recent 10 events
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      })

      const totalPages = Math.ceil(total / limit)

      return {
        data: fighters as Fighter[],
        pagination: {
          page,
          limit,
          total,
          totalPages
        }
      }
    } catch (error) {
      throw createError('Failed to fetch fighters', 500)
    }
  }

  async searchFighters(
    search: string, 
    options: { page: number; limit: number; sortBy?: string; sortOrder?: 'asc' | 'desc' }
  ): Promise<PaginatedResponse<Fighter>> {
    try {
      const { page = 1, limit = 20, sortBy = 'name', sortOrder = 'asc' } = options
      const skip = (page - 1) * limit

      const where = {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { nationality: { contains: search, mode: 'insensitive' } },
          { team: { style: { contains: search, mode: 'insensitive' } } }
        ]
      }

      const total = await prisma.fighter.count({ where })

      const fighters = await prisma.fighter.findMany({
        where,
        include: {
          attributes: true,
          team: true,
          medicalHistory: {
            orderBy: { date: 'desc' },
            take: 5
          },
          events: {
            include: {
              event: true
            },
            orderBy: { createdAt: 'desc' },
            take: 10
          }
        },
        orderBy: { [sortBy]: sortOrder },
        skip,
        take: limit
      })

      const totalPages = Math.ceil(total / limit)

      return {
        data: fighters as Fighter[],
        pagination: {
          page,
          limit,
          total,
          totalPages
        }
      }
    } catch (error) {
      throw createError('Failed to search fighters', 500)
    }
  }

  async getFighterById(id: string): Promise<Fighter | null> {
    try {
      const fighter = await prisma.fighter.findUnique({
        where: { id },
        include: {
          attributes: true,
          team: true,
          medicalHistory: {
            orderBy: { date: 'desc' }
          },
          events: {
            include: {
              event: true
            },
            orderBy: { createdAt: 'desc' }
          }
        }
      })

      return fighter as Fighter
    } catch (error) {
      throw createError('Failed to fetch fighter', 500)
    }
  }

  async getFighterProfile(id: string): Promise<Fighter | null> {
    try {
      const fighter = await prisma.fighter.findUnique({
        where: { id },
        include: {
          attributes: true,
          team: true,
          medicalHistory: {
            orderBy: { date: 'desc' }
          },
          events: {
            include: {
              event: true
            },
            orderBy: { createdAt: 'desc' }
          }
        }
      })

      return fighter as Fighter
    } catch (error) {
      throw createError('Failed to fetch fighter profile', 500)
    }
  }

  async getFighterMedicalHistory(id: string) {
    try {
      const medicalHistory = await prisma.medicalRecord.findMany({
        where: { fighterId: id },
        orderBy: { date: 'desc' }
      })

      return medicalHistory
    } catch (error) {
      throw createError('Failed to fetch medical history', 500)
    }
  }

  async getFighterEvents(id: string) {
    try {
      const events = await prisma.eventFighter.findMany({
        where: { fighterId: id },
        include: {
          event: true
        },
        orderBy: { createdAt: 'desc' }
      })

      return events
    } catch (error) {
      throw createError('Failed to fetch fighter events', 500)
    }
  }

  async getFighterAttributes(id: string) {
    try {
      const attributes = await prisma.fighterAttributes.findUnique({
        where: { fighterId: id }
      })

      return attributes
    } catch (error) {
      throw createError('Failed to fetch fighter attributes', 500)
    }
  }

  async getFighterTeam(id: string) {
    try {
      const team = await prisma.team.findUnique({
        where: { fighterId: id }
      })

      return team
    } catch (error) {
      throw createError('Failed to fetch fighter team', 500)
    }
  }

  async createFighter(data: CreateFighterRequest): Promise<Fighter> {
    try {
      const fighter = await prisma.fighter.create({
        data: {
          name: data.name,
          age: data.age,
          nationality: data.nationality,
          weightClass: data.weightClass,
          height: data.height,
          reach: data.reach,
          record: { wins: 0, losses: 0, draws: 0, kos: 0 },
          isRetired: false,
          isActive: true,
          morale: 75, // Default morale
          attributes: {
            create: data.attributes
          },
          ...(data.team && {
            team: {
              create: data.team
            }
          })
        },
        include: {
          attributes: true,
          team: true
        }
      })

      return fighter as Fighter
    } catch (error) {
      throw createError('Failed to create fighter', 500)
    }
  }

  async updateFighter(id: string, data: UpdateFighterRequest): Promise<Fighter | null> {
    try {
      const fighter = await prisma.fighter.update({
        where: { id },
        data,
        include: {
          attributes: true,
          team: true
        }
      })

      return fighter as Fighter
    } catch (error) {
      if (error.code === 'P2025') {
        throw notFound('Fighter')
      }
      throw createError('Failed to update fighter', 500)
    }
  }

  async updateFighterMorale(id: string, morale: number): Promise<Fighter | null> {
    try {
      const fighter = await prisma.fighter.update({
        where: { id },
        data: { morale },
        include: {
          attributes: true,
          team: true
        }
      })

      return fighter as Fighter
    } catch (error) {
      if (error.code === 'P2025') {
        throw notFound('Fighter')
      }
      throw createError('Failed to update fighter morale', 500)
    }
  }

  async updateFighterAttributes(id: string, attributes: any): Promise<Fighter | null> {
    try {
      await prisma.fighterAttributes.update({
        where: { fighterId: id },
        data: attributes
      })

      const fighter = await prisma.fighter.findUnique({
        where: { id },
        include: {
          attributes: true,
          team: true
        }
      })

      return fighter as Fighter
    } catch (error) {
      if (error.code === 'P2025') {
        throw notFound('Fighter')
      }
      throw createError('Failed to update fighter attributes', 500)
    }
  }

  async updateFighterTeam(id: string, teamData: any): Promise<any> {
    try {
      const team = await prisma.team.upsert({
        where: { fighterId: id },
        update: teamData,
        create: {
          fighterId: id,
          ...teamData
        }
      })

      return team
    } catch (error) {
      throw createError('Failed to update fighter team', 500)
    }
  }

  async retireFighter(id: string): Promise<Fighter | null> {
    try {
      const fighter = await prisma.fighter.update({
        where: { id },
        data: { 
          isRetired: true,
          isActive: false
        },
        include: {
          attributes: true,
          team: true
        }
      })

      return fighter as Fighter
    } catch (error) {
      if (error.code === 'P2025') {
        throw notFound('Fighter')
      }
      throw createError('Failed to retire fighter', 500)
    }
  }

  async activateFighter(id: string): Promise<Fighter | null> {
    try {
      const fighter = await prisma.fighter.update({
        where: { id },
        data: { 
          isRetired: false,
          isActive: true
        },
        include: {
          attributes: true,
          team: true
        }
      })

      return fighter as Fighter
    } catch (error) {
      if (error.code === 'P2025') {
        throw notFound('Fighter')
      }
      throw createError('Failed to activate fighter', 500)
    }
  }

  async getFightersByWeightClass(weightClass: string) {
    try {
      const fighters = await prisma.fighter.findMany({
        where: { 
          weightClass: weightClass as any,
          isActive: true,
          isRetired: false
        },
        include: {
          attributes: true,
          team: true
        },
        orderBy: { name: 'asc' }
      })

      return fighters
    } catch (error) {
      throw createError('Failed to fetch fighters by weight class', 500)
    }
  }

  async getFightersByNationality(nationality: string) {
    try {
      const fighters = await prisma.fighter.findMany({
        where: { 
          nationality,
          isActive: true,
          isRetired: false
        },
        include: {
          attributes: true,
          team: true
        },
        orderBy: { name: 'asc' }
      })

      return fighters
    } catch (error) {
      throw createError('Failed to fetch fighters by nationality', 500)
    }
  }

  async getActiveFighters() {
    try {
      const fighters = await prisma.fighter.findMany({
        where: { 
          isActive: true,
          isRetired: false
        },
        include: {
          attributes: true,
          team: true
        },
        orderBy: { name: 'asc' }
      })

      return fighters
    } catch (error) {
      throw createError('Failed to fetch active fighters', 500)
    }
  }

  async getRetiredFighters() {
    try {
      const fighters = await prisma.fighter.findMany({
        where: { 
          isRetired: true
        },
        include: {
          attributes: true,
          team: true
        },
        orderBy: { name: 'asc' }
      })

      return fighters
    } catch (error) {
      throw createError('Failed to fetch retired fighters', 500)
    }
  }

  async getTopFighters(limit: number, criteria: string = 'morale', weightClass?: string) {
    try {
      const where: any = {
        isActive: true,
        isRetired: false
      }

      if (weightClass) {
        where.weightClass = weightClass
      }

      let orderBy: any = {}
      
      switch (criteria) {
        case 'morale':
          orderBy.morale = 'desc'
          break
        case 'technical':
          orderBy.attributes = { technical: 'desc' }
          break
        case 'mental':
          orderBy.attributes = { mental: 'desc' }
          break
        case 'physical':
          orderBy.attributes = { physical: 'desc' }
          break
        case 'record':
          orderBy.record = 'desc'
          break
        default:
          orderBy.morale = 'desc'
      }

      const fighters = await prisma.fighter.findMany({
        where,
        include: {
          attributes: true,
          team: true
        },
        orderBy,
        take: limit
      })

      return fighters
    } catch (error) {
      throw createError('Failed to fetch top fighters', 500)
    }
  }

  async createBulkFighters(fightersData: CreateFighterRequest[]) {
    try {
      const createdFighters = []

      for (const data of fightersData) {
        const fighter = await this.createFighter(data)
        createdFighters.push(fighter)
      }

      return createdFighters
    } catch (error) {
      throw createError('Failed to create bulk fighters', 500)
    }
  }

  async duplicateFighter(id: string): Promise<Fighter | null> {
    try {
      const originalFighter = await prisma.fighter.findUnique({
        where: { id },
        include: {
          attributes: true,
          team: true
        }
      })

      if (!originalFighter) {
        throw notFound('Fighter to duplicate')
      }

      const duplicatedFighter = await prisma.fighter.create({
        data: {
          name: `${originalFighter.name} (Copy)`,
          age: originalFighter.age,
          nationality: originalFighter.nationality,
          weightClass: originalFighter.weightClass,
          height: originalFighter.height,
          reach: originalFighter.reach,
          record: { wins: 0, losses: 0, draws: 0, kos: 0 },
          isRetired: false,
          isActive: true,
          morale: 75,
          attributes: {
            create: originalFighter.attributes
          },
          ...(originalFighter.team && {
            team: {
              create: {
                trainer: originalFighter.team.trainer,
                cutman: originalFighter.team.cutman,
                style: originalFighter.team.style,
                loyalty: originalFighter.team.loyalty,
                experience: originalFighter.team.experience
              }
            }
          })
        },
        include: {
          attributes: true,
          team: true
        }
      })

      return duplicatedFighter as Fighter
    } catch (error) {
      throw error
    }
  }
}
