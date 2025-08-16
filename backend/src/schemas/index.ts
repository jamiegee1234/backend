import { z } from 'zod'

// Base schemas for common fields
export const idSchema = z.string().uuid()
export const emailSchema = z.string().email()
export const passwordSchema = z.string().min(8).max(100)
export const nameSchema = z.string().min(1).max(100)
export const descriptionSchema = z.string().min(1).max(1000)

// User schemas
export const userRoleSchema = z.enum(['PROMOTER', 'FIGHTER', 'OBSERVER', 'ADMIN'])

export const createUserSchema = z.object({
  email: emailSchema,
  username: z.string().min(3).max(30),
  password: passwordSchema,
  role: userRoleSchema.optional().default('OBSERVER')
})

export const loginUserSchema = z.object({
  email: emailSchema,
  password: z.string().min(1)
})

export const updateUserSchema = z.object({
  email: emailSchema.optional(),
  username: z.string().min(3).max(30).optional(),
  role: userRoleSchema.optional()
})

// Fighter schemas
export const weightClassSchema = z.enum([
  'STRAWWEIGHT',
  'FLYWEIGHT',
  'BANTAMWEIGHT',
  'FEATHERWEIGHT',
  'LIGHTWEIGHT',
  'WELTERWEIGHT',
  'MIDDLEWEIGHT',
  'LIGHT_HEAVYWEIGHT',
  'HEAVYWEIGHT',
  'SUPER_HEAVYWEIGHT'
])

export const fighterRecordSchema = z.object({
  wins: z.number().int().min(0),
  losses: z.number().int().min(0),
  draws: z.number().int().min(0),
  kos: z.number().int().min(0)
})

export const technicalSkillsSchema = z.object({
  punching: z.number().int().min(1).max(100),
  kicking: z.number().int().min(1).max(100),
  grappling: z.number().int().min(1).max(100),
  footwork: z.number().int().min(1).max(100),
  defense: z.number().int().min(1).max(100),
  counterPunching: z.number().int().min(1).max(100)
})

export const mentalAttributesSchema = z.object({
  confidence: z.number().int().min(1).max(100),
  focus: z.number().int().min(1).max(100),
  aggression: z.number().int().min(1).max(100),
  discipline: z.number().int().min(1).max(100),
  composure: z.number().int().min(1).max(100),
  killerInstinct: z.number().int().min(1).max(100)
})

export const physicalAttributesSchema = z.object({
  strength: z.number().int().min(1).max(100),
  speed: z.number().int().min(1).max(100),
  endurance: z.number().int().min(1).max(100),
  reflexes: z.number().int().min(1).max(100),
  power: z.number().int().min(1).max(100),
  stamina: z.number().int().min(1).max(100)
})

export const fighterAttributesSchema = z.object({
  technical: technicalSkillsSchema,
  mental: mentalAttributesSchema,
  physical: physicalAttributesSchema,
  cutResistance: z.number().int().min(1).max(100),
  chin: z.number().int().min(1).max(100),
  recovery: z.number().int().min(1).max(100)
})

export const teamSchema = z.object({
  trainer: nameSchema,
  cutman: nameSchema,
  style: z.string().min(1).max(100),
  loyalty: z.number().int().min(1).max(100),
  experience: z.number().int().min(0).max(50)
})

export const createFighterSchema = z.object({
  name: nameSchema,
  age: z.number().int().min(16).max(60),
  nationality: z.string().min(1).max(100),
  weightClass: weightClassSchema,
  height: z.number().positive().max(300).optional(), // in cm
  reach: z.number().positive().max(300).optional(), // in cm
  attributes: fighterAttributesSchema,
  team: teamSchema.optional()
})

export const updateFighterSchema = z.object({
  name: nameSchema.optional(),
  age: z.number().int().min(16).max(60).optional(),
  nationality: z.string().min(1).max(100).optional(),
  weightClass: weightClassSchema.optional(),
  height: z.number().positive().max(300).optional(),
  reach: z.number().positive().max(300).optional(),
  morale: z.number().int().min(1).max(100).optional(),
  isRetired: z.boolean().optional(),
  isActive: z.boolean().optional()
})

export const fighterFiltersSchema = z.object({
  weightClass: weightClassSchema.optional(),
  nationality: z.string().optional(),
  isActive: z.boolean().optional(),
  isRetired: z.boolean().optional(),
  minAge: z.number().int().min(16).max(60).optional(),
  maxAge: z.number().int().min(16).max(60).optional(),
  minMorale: z.number().int().min(1).max(100).optional(),
  maxMorale: z.number().int().min(1).max(100).optional(),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20)
})

// Event schemas
export const eventStatusSchema = z.enum([
  'SCHEDULED',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
  'POSTPONED'
])

export const createEventSchema = z.object({
  name: nameSchema,
  date: z.string().datetime(),
  venue: nameSchema,
  city: nameSchema,
  country: nameSchema,
  sanctioning: z.string().min(1).max(100),
  maxWeight: z.number().positive().max(200).optional(), // in kg
  minWeight: z.number().positive().max(200).optional(), // in kg
  refereeId: idSchema.optional(),
  fighterIds: z.array(idSchema).min(2).max(20)
})

export const updateEventSchema = z.object({
  name: nameSchema.optional(),
  date: z.string().datetime().optional(),
  venue: nameSchema.optional(),
  city: nameSchema.optional(),
  country: nameSchema.optional(),
  sanctioning: z.string().min(1).max(100).optional(),
  maxWeight: z.number().positive().max(200).optional(),
  minWeight: z.number().positive().max(200).optional(),
  refereeId: idSchema.optional(),
  status: eventStatusSchema.optional()
})

export const eventFiltersSchema = z.object({
  status: eventStatusSchema.optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  sanctioning: z.string().optional(),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20)
})

// Referee schemas
export const createRefereeSchema = z.object({
  name: nameSchema,
  leniency: z.number().int().min(1).max(100),
  foulsStrictness: z.number().int().min(1).max(100),
  experience: z.number().int().min(0).max(50)
})

export const updateRefereeSchema = z.object({
  name: nameSchema.optional(),
  leniency: z.number().int().min(1).max(100).optional(),
  foulsStrictness: z.number().int().min(1).max(100).optional(),
  experience: z.number().int().min(0).max(50).optional(),
  isActive: z.boolean().optional()
})

// Timeline event schemas
export const timelineEventTypeSchema = z.enum([
  'PRESS_CONFERENCE',
  'WEIGH_IN',
  'MEDICAL_CHECK',
  'DRUG_TEST',
  'TRAINING_SESSION',
  'INTERVIEW',
  'FAN_MEETING',
  'RING_WALK',
  'FIGHT_START',
  'ROUND_START',
  'ROUND_END',
  'FIGHT_END',
  'POST_FIGHT_INTERVIEW',
  'AWARD_CEREMONY'
])

export const timelineEffectSchema = z.object({
  fighterId: idSchema.optional(),
  moraleChange: z.number().int().min(-100).max(100).optional(),
  attributeChanges: z.any().optional(), // Complex object, validate in service
  medicalIssues: z.array(z.string()).optional(),
  weightIssues: z.array(z.string()).optional()
})

export const createTimelineEventSchema = z.object({
  eventId: idSchema,
  time: z.number().int().min(0),
  type: timelineEventTypeSchema,
  title: nameSchema,
  description: descriptionSchema.optional(),
  effect: timelineEffectSchema.optional()
})

// Medical record schemas
export const medicalRecordTypeSchema = z.enum([
  'CUT',
  'FRACTURE',
  'CONCUSSION',
  'SPRAIN',
  'STRAIN',
  'SUSPENSION',
  'DRUG_TEST_FAILURE',
  'WEIGHT_MISS',
  'OTHER'
])

export const medicalRestrictionsSchema = z.object({
  noTraining: z.boolean().optional(),
  noFighting: z.boolean().optional(),
  limitedContact: z.boolean().optional(),
  weightRestrictions: z.string().optional(),
  other: z.string().optional()
})

export const createMedicalRecordSchema = z.object({
  fighterId: idSchema,
  type: medicalRecordTypeSchema,
  severity: z.number().int().min(1).max(100),
  description: descriptionSchema,
  diagnosis: z.string().optional(),
  treatment: z.string().optional(),
  recoveryTime: z.number().int().min(0).max(365).optional(), // days
  restrictions: medicalRestrictionsSchema.optional()
})

export const updateMedicalRecordSchema = z.object({
  type: medicalRecordTypeSchema.optional(),
  severity: z.number().int().min(1).max(100).optional(),
  description: descriptionSchema.optional(),
  diagnosis: z.string().optional(),
  treatment: z.string().optional(),
  recoveryTime: z.number().int().min(0).max(365).optional(),
  restrictions: medicalRestrictionsSchema.optional(),
  isResolved: z.boolean().optional(),
  resolvedAt: z.string().datetime().optional()
})

// Notification schemas
export const notificationPrioritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT'])
export const notificationTypeSchema = z.enum([
  'WEIGHT_MISS',
  'MEDICAL_ISSUE',
  'DRUG_TEST',
  'SUSPENSION',
  'TRAINER_WARNING',
  'FIGHT_UPDATE',
  'SYSTEM_ALERT',
  'ACHIEVEMENT',
  'OTHER'
])

export const createNotificationSchema = z.object({
  userId: idSchema.optional(),
  message: descriptionSchema,
  title: nameSchema.optional(),
  priority: notificationPrioritySchema.optional().default('MEDIUM'),
  type: notificationTypeSchema,
  linkedEvent: idSchema.optional(),
  linkedFighter: idSchema.optional(),
  expiresAt: z.string().datetime().optional()
})

export const updateNotificationSchema = z.object({
  message: descriptionSchema.optional(),
  title: nameSchema.optional(),
  priority: notificationPrioritySchema.optional(),
  type: notificationTypeSchema.optional(),
  read: z.boolean().optional(),
  expiresAt: z.string().datetime().optional()
})

// Pagination schemas
export const paginationSchema = z.object({
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20)
})

// Query parameter schemas
export const queryParamsSchema = z.object({
  page: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1)).optional().default(1),
  limit: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1).max(100)).optional().default(20),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc')
})

// WebSocket event schemas
export const webSocketEventSchema = z.object({
  type: z.enum(['FIGHT_UPDATE', 'NOTIFICATION', 'TIMELINE_EVENT', 'MEDICAL_UPDATE']),
  data: z.any(),
  timestamp: z.string().datetime()
})

// Export all schemas
export const schemas = {
  // User
  createUser: createUserSchema,
  loginUser: loginUserSchema,
  updateUser: updateUserSchema,
  
  // Fighter
  createFighter: createFighterSchema,
  updateFighter: updateFighterSchema,
  fighterFilters: fighterFiltersSchema,
  
  // Event
  createEvent: createEventSchema,
  updateEvent: updateEventSchema,
  eventFilters: eventFiltersSchema,
  
  // Referee
  createReferee: createRefereeSchema,
  updateReferee: updateRefereeSchema,
  
  // Timeline
  createTimelineEvent: createTimelineEventSchema,
  
  // Medical
  createMedicalRecord: createMedicalRecordSchema,
  updateMedicalRecord: updateMedicalRecordSchema,
  
  // Notification
  createNotification: createNotificationSchema,
  updateNotification: updateNotificationSchema,
  
  // Common
  id: idSchema,
  pagination: paginationSchema,
  queryParams: queryParamsSchema,
  webSocketEvent: webSocketEventSchema
}
