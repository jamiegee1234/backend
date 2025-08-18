import prisma from '../lib/prisma'
import { Notification } from '../types'
import { createError } from '../middleware/errorHandler'

interface CreateNotificationRequest {
  userId?: string
  message: string
  title?: string
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  type: 'WEIGHT_MISS' | 'MEDICAL_ISSUE' | 'DRUG_TEST' | 'SUSPENSION' | 'TRAINER_WARNING' | 'FIGHT_UPDATE' | 'SYSTEM_ALERT' | 'ACHIEVEMENT' | 'OTHER'
  linkedEvent?: string
  linkedFighter?: string
  expiresAt?: Date
}

export class NotificationService {
  async createNotification(data: CreateNotificationRequest): Promise<any> {
    try {
      const notification = await prisma.notification.create({
        data: {
          userId: data.userId,
          message: data.message,
          title: data.title,
          priority: data.priority || 'MEDIUM',
          type: data.type,
          linkedEvent: data.linkedEvent,
          linkedFighter: data.linkedFighter,
          expiresAt: data.expiresAt,
          read: false
        }
      })

      return notification
    } catch (error) {
      throw createError('Failed to create notification', 500)
    }
  }

  async getNotificationsByUserId(userId: string): Promise<any> {
    try {
      const notifications = await prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
      })

      return {
        data: notifications,
        pagination: {
          page: 1,
          limit: notifications.length,
          total: notifications.length,
          totalPages: 1
        }
      }
    } catch (error) {
      throw createError('Failed to fetch notifications', 500)
    }
  }

  async markAsRead(notificationId: string): Promise<any> {
    try {
      const notification = await prisma.notification.update({
        where: { id: notificationId },
        data: { read: true }
      })

      return notification
    } catch (error) {
      throw createError('Failed to mark notification as read', 500)
    }
  }

  async deleteNotification(notificationId: string): Promise<void> {
    try {
      await prisma.notification.delete({
        where: { id: notificationId }
      })
    } catch (error) {
      throw createError('Failed to delete notification', 500)
    }
  }
}