import { z } from 'zod'

// Basic validation schemas
export const createUser = z.object({
  email: z.string().email(),
  username: z.string().min(3),
  password: z.string().min(6),
  role: z.enum(['PROMOTER', 'FIGHTER', 'OBSERVER', 'ADMIN']).optional().default('OBSERVER')
})

export const loginUser = z.object({
  email: z.string().email(),
  password: z.string()
})

export const createFighter = z.object({
  name: z.string().min(2),
  age: z.number().int().min(18).max(50),
  nationality: z.string().min(2),
  weightClass: z.enum(['STRAWWEIGHT', 'FLYWEIGHT', 'BANTAMWEIGHT', 'FEATHERWEIGHT', 'LIGHTWEIGHT', 'WELTERWEIGHT', 'MIDDLEWEIGHT', 'LIGHT_HEAVYWEIGHT', 'HEAVYWEIGHT', 'SUPER_HEAVYWEIGHT']),
  height: z.number().optional(),
  reach: z.number().optional(),
  attributes: z.object({
    technical: z.any(),
    mental: z.any(),
    physical: z.any(),
    cutResistance: z.number().min(1).max(100).default(50),
    chin: z.number().min(1).max(100).default(50),
    recovery: z.number().min(1).max(100).default(50)
  }),
  team: z.object({
    trainer: z.string(),
    cutman: z.string(),
    style: z.string(),
    loyalty: z.number().min(1).max(100).default(50),
    experience: z.number().min(0).default(0)
  }).optional()
})

export const updateFighter = z.object({
  name: z.string().min(2).optional(),
  age: z.number().int().min(18).max(50).optional(),
  nationality: z.string().min(2).optional(),
  weightClass: z.enum(['STRAWWEIGHT', 'FLYWEIGHT', 'BANTAMWEIGHT', 'FEATHERWEIGHT', 'LIGHTWEIGHT', 'WELTERWEIGHT', 'MIDDLEWEIGHT', 'LIGHT_HEAVYWEIGHT', 'HEAVYWEIGHT', 'SUPER_HEAVYWEIGHT']).optional(),
  height: z.number().optional(),
  reach: z.number().optional(),
  morale: z.number().min(0).max(100).optional(),
  isRetired: z.boolean().optional(),
  isActive: z.boolean().optional()
})

export const createEvent = z.object({
  name: z.string().min(3),
  date: z.string(),
  venue: z.string().min(3),
  city: z.string().min(2),
  country: z.string().min(2),
  sanctioning: z.string(),
  maxWeight: z.number().optional(),
  minWeight: z.number().optional(),
  refereeId: z.string().optional(),
  fighterIds: z.array(z.string())
})

export const createMedicalRecord = z.object({
  fighterId: z.string(),
  type: z.enum(['CUT', 'FRACTURE', 'CONCUSSION', 'SPRAIN', 'STRAIN', 'SUSPENSION', 'DRUG_TEST_FAILURE', 'WEIGHT_MISS', 'OTHER']),
  severity: z.number().min(1).max(100),
  description: z.string(),
  diagnosis: z.string().optional(),
  treatment: z.string().optional(),
  recoveryTime: z.number().optional(),
  restrictions: z.any().optional()
})

export const createNotification = z.object({
  userId: z.string().optional(),
  message: z.string(),
  title: z.string().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  type: z.enum(['WEIGHT_MISS', 'MEDICAL_ISSUE', 'DRUG_TEST', 'SUSPENSION', 'TRAINER_WARNING', 'FIGHT_UPDATE', 'SYSTEM_ALERT', 'ACHIEVEMENT', 'OTHER']),
  linkedEvent: z.string().optional(),
  linkedFighter: z.string().optional(),
  expiresAt: z.date().optional()
})

export const idParam = z.object({
  id: z.string()
})

export const paginationQuery = z.object({
  page: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1)).optional().default('1'),
  limit: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1).max(100)).optional().default('20')
})

export const fighterFilters = z.object({
  weightClass: z.enum(['STRAWWEIGHT', 'FLYWEIGHT', 'BANTAMWEIGHT', 'FEATHERWEIGHT', 'LIGHTWEIGHT', 'WELTERWEIGHT', 'MIDDLEWEIGHT', 'LIGHT_HEAVYWEIGHT', 'HEAVYWEIGHT', 'SUPER_HEAVYWEIGHT']).optional(),
  nationality: z.string().optional(),
  isActive: z.string().transform(val => val === 'true').optional(),
  isRetired: z.string().transform(val => val === 'true').optional(),
  minAge: z.string().transform(val => parseInt(val, 10)).optional(),
  maxAge: z.string().transform(val => parseInt(val, 10)).optional(),
  minMorale: z.string().transform(val => parseInt(val, 10)).optional(),
  maxMorale: z.string().transform(val => parseInt(val, 10)).optional()
})

export const searchQuery = z.object({
  q: z.string(),
  page: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1)).optional().default('1'),
  limit: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1).max(100)).optional().default('20'),
  sortBy: z.string().optional().default('name'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc')
})

export const webSocketEvent = z.object({
  type: z.enum(['FIGHT_UPDATE', 'NOTIFICATION', 'TIMELINE_EVENT', 'MEDICAL_UPDATE']),
  data: z.any(),
  timestamp: z.string()
})

// Export all schemas as a single object for easier importing
export const schemas = {
  createUser,
  loginUser,
  createFighter,
  updateFighter,
  createEvent,
  createMedicalRecord,
  createNotification,
  idParam,
  paginationQuery,
  fighterFilters,
  searchQuery,
  webSocketEvent
}