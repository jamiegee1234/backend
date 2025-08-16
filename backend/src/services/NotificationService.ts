import prisma from '../lib/prisma'
import { Notification, CreateNotificationRequest } from '../types'
import { createError } from '../middleware/errorHandler'

export class NotificationService {
  async createNotification(data: CreateNotificationRequest): Promise<Notification> {
    try {
      const notification = await prisma.notification.create({
        data: {
          userId: data.userId,
          message: data.message,
          title: data.title,
          priority: data.priority,
          type: data.type,
          linkedEvent: data.linkedEvent,
          linkedFighter: data.linkedFighter,
          expiresAt: data.expiresAt ? new Date(data.expiresAt) : null
        }
      })

      return notification as Notification
    } catch (error) {
      throw createError('Failed to create notification', 500)
    }
  }

  async getNotifications(userId?: string, filters?: {
    read?: boolean
    priority?: string
    type?: string
    page?: number
    limit?: number
  }): Promise<{ data: Notification[]; pagination: any }> {
    try {
      const { page = 1, limit = 20, ...filterOptions } = filters || {}
      const skip = (page - 1) * limit

      const where: any = {}
      
      if (userId) {
        where.userId = userId
      }
      
      if (filterOptions.read !== undefined) {
        where.read = filterOptions.read
      }
      
      if (filterOptions.priority) {
        where.priority = filterOptions.priority
      }
      
      if (filterOptions.type) {
        where.type = filterOptions.type
      }

      const total = await prisma.notification.count({ where })

      const notifications = await prisma.notification.findMany({
        where,
        orderBy: [
          { priority: 'desc' },
          { createdAt: 'desc' }
        ],
        skip,
        take: limit
      })

      const totalPages = Math.ceil(total / limit)

      return {
        data: notifications as Notification[],
        pagination: {
          page,
          limit,
          total,
          totalPages
        }
      }
    } catch (error) {
      throw createError('Failed to fetch notifications', 500)
    }
  }

  async markAsRead(notificationIds: string[], userId?: string): Promise<void> {
    try {
      const where: any = {
        id: { in: notificationIds }
      }

      if (userId) {
        where.userId = userId
      }

      await prisma.notification.updateMany({
        where,
        data: { read: true }
      })
    } catch (error) {
      throw createError('Failed to mark notifications as read', 500)
    }
  }

  async deleteNotification(id: string, userId?: string): Promise<void> {
    try {
      const where: any = { id }

      if (userId) {
        where.userId = userId
      }

      await prisma.notification.deleteMany({ where })
    } catch (error) {
      throw createError('Failed to delete notification', 500)
    }
  }

  async getUnreadCount(userId?: string): Promise<number> {
    try {
      const where: any = { read: false }

      if (userId) {
        where.userId = userId
      }

      return await prisma.notification.count({ where })
    } catch (error) {
      throw createError('Failed to get unread count', 500)
    }
  }

  async createSystemNotification(
    message: string,
    title?: string,
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' = 'MEDIUM',
    type: string = 'SYSTEM_ALERT'
  ): Promise<void> {
    try {
      await this.createNotification({
        message,
        title,
        priority,
        type: type as any
      })
    } catch (error) {
      console.error('Failed to create system notification:', error)
    }
  }

  async createWeightMissNotification(fighterId: string, fighterName: string, weightMiss: number): Promise<void> {
    try {
      await this.createNotification({
        message: `${fighterName} missed weight by ${weightMiss.toFixed(1)} lbs`,
        title: 'Weight Miss Alert',
        type: 'WEIGHT_MISS',
        priority: 'HIGH',
        linkedFighter: fighterId
      })
    } catch (error) {
      console.error('Failed to create weight miss notification:', error)
    }
  }

  async createMedicalIssueNotification(
    fighterId: string,
    fighterName: string,
    issueType: string,
    severity: number
  ): Promise<void> {
    try {
      const priority = severity > 70 ? 'URGENT' : severity > 50 ? 'HIGH' : 'MEDIUM'
      
      await this.createNotification({
        message: `${fighterName} has a ${issueType.toLowerCase()} (severity: ${severity})`,
        title: 'Medical Issue Alert',
        type: 'MEDICAL_ISSUE',
        priority,
        linkedFighter: fighterId
      })
    } catch (error) {
      console.error('Failed to create medical issue notification:', error)
    }
  }

  async createFightUpdateNotification(
    eventId: string,
    eventName: string,
    message: string
  ): Promise<void> {
    try {
      await this.createNotification({
        message,
        title: `Fight Update: ${eventName}`,
        type: 'FIGHT_UPDATE',
        priority: 'MEDIUM',
        linkedEvent: eventId
      })
    } catch (error) {
      console.error('Failed to create fight update notification:', error)
    }
  }

  async cleanupExpiredNotifications(): Promise<void> {
    try {
      const now = new Date()
      
      await prisma.notification.deleteMany({
        where: {
          expiresAt: {
            lt: now
          }
        }
      })
    } catch (error) {
      console.error('Failed to cleanup expired notifications:', error)
    }
  }

  async sendBulkNotification(
    message: string,
    title: string,
    userIds: string[],
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' = 'MEDIUM',
    type: string = 'SYSTEM_ALERT'
  ): Promise<void> {
    try {
      const notifications = userIds.map(userId => ({
        userId,
        message,
        title,
        priority,
        type: type as any
      }))

      await prisma.notification.createMany({
        data: notifications
      })
    } catch (error) {
      throw createError('Failed to send bulk notifications', 500)
    }
  }
}
