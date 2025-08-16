'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Bell, AlertTriangle, CheckCircle, Info, X } from 'lucide-react'

interface Notification {
  id: string
  type: 'drug-test' | 'match-offer' | 'weight-issue' | 'injury' | 'media' | 'contract'
  title: string
  message: string
  timestamp: Date
  priority: 'high' | 'medium' | 'low'
  read: boolean
  actionRequired: boolean
}

interface NotificationsPanelProps {
  notifications?: Notification[]
}

export function NotificationsPanel({ notifications }: NotificationsPanelProps) {
  const [expandedNotifications, setExpandedNotifications] = useState<Set<string>>(new Set())

  // Mock notifications for demonstration
  const mockNotifications: Notification[] = [
    {
      id: '1',
      type: 'drug-test',
      title: 'Drug Test Results - Anthony Johnson',
      message: 'VADA test results received. All tests negative. Fighter cleared for competition.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      priority: 'high',
      read: false,
      actionRequired: false
    },
    {
      id: '2',
      type: 'match-offer',
      title: 'Fight Offer - WBC Title Eliminator',
      message: 'Promoter Eddie Hearn offers $2.5M for AJ vs Ruiz Jr. WBC eliminator. Response needed within 48 hours.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      priority: 'high',
      read: false,
      actionRequired: true
    },
    {
      id: '3',
      type: 'weight-issue',
      title: 'Weight Warning - Mike Tyson',
      message: 'Tyson currently 8lbs over limit for Dec 15 fight. Consider adjusting training schedule.',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      priority: 'medium',
      read: true,
      actionRequired: true
    },
    {
      id: '4',
      type: 'injury',
      title: 'Medical Update - Pacquiao',
      message: 'Pacquiao cleared for light training. Expected return to full training in 2 weeks.',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      priority: 'medium',
      read: true,
      actionRequired: false
    },
    {
      id: '5',
      type: 'media',
      title: 'ESPN Interview Request',
      message: 'ESPN requesting interview with AJ for pre-fight coverage. Available Dec 8-10.',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      priority: 'low',
      read: true,
      actionRequired: true
    }
  ]

  const notificationList = notifications || mockNotifications

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'drug-test': return '🧪'
      case 'match-offer': return '🥊'
      case 'weight-issue': return '⚖️'
      case 'injury': return '🏥'
      case 'media': return '📺'
      case 'contract': return '📄'
      default: return '📢'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-600/20 text-red-400 border-red-600/30'
      case 'medium': return 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30'
      case 'low': return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'drug-test': return 'bg-purple-600/20 text-purple-400 border-purple-600/30'
      case 'match-offer': return 'bg-emerald-600/20 text-emerald-400 border-emerald-600/30'
      case 'weight-issue': return 'bg-orange-600/20 text-orange-400 border-orange-600/30'
      case 'injury': return 'bg-red-600/20 text-red-400 border-red-600/30'
      case 'media': return 'bg-blue-600/20 text-blue-400 border-blue-600/30'
      case 'contract': return 'bg-indigo-600/20 text-indigo-400 border-indigo-600/30'
      default: return 'bg-slate-600/20 text-slate-400 border-slate-600/30'
    }
  }

  const toggleNotification = (id: string) => {
    const newExpanded = new Set(expandedNotifications)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedNotifications(newExpanded)
  }

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)

    if (days > 0) return `${days}d ago`
    if (hours > 0) return `${hours}h ago`
    return 'Just now'
  }

  const unreadCount = notificationList.filter(n => !n.read).length
  const highPriorityCount = notificationList.filter(n => n.priority === 'high' && !n.read).length

  return (
    <Card className="bg-slate-800/50 border-slate-700/50">
      <CardHeader>
        <CardTitle className="text-white flex items-center justify-between">
          <span className="flex items-center">
            <Bell className="w-5 h-5 mr-2 text-blue-400" />
            Notifications
          </span>
          <div className="flex items-center space-x-2">
            {unreadCount > 0 && (
              <Badge variant="destructive" className="bg-red-600 text-white">
                {unreadCount}
              </Badge>
            )}
            {highPriorityCount > 0 && (
              <Badge className="bg-orange-600/20 text-orange-400 border-orange-600/30">
                {highPriorityCount} High Priority
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {notificationList.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-3 rounded-lg border transition-all ${
                notification.read 
                  ? 'bg-slate-700/20 border-slate-700/30' 
                  : 'bg-slate-700/40 border-slate-600/50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="text-2xl">{getNotificationIcon(notification.type)}</div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className={`text-sm font-medium ${
                          notification.read ? 'text-slate-300' : 'text-white'
                        }`}>
                          {notification.title}
                        </h4>
                        <Badge className={getPriorityColor(notification.priority)}>
                          {notification.priority}
                        </Badge>
                        <Badge className={getTypeColor(notification.type)}>
                          {notification.type.replace('-', ' ')}
                        </Badge>
                      </div>
                      
                      <p className={`text-sm ${
                        notification.read ? 'text-slate-400' : 'text-slate-300'
                      }`}>
                        {notification.message}
                      </p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-slate-500">
                          {formatTimestamp(notification.timestamp)}
                        </span>
                        
                        <div className="flex items-center space-x-2">
                          {notification.actionRequired && (
                            <Badge variant="outline" className="border-orange-600/30 text-orange-400 text-xs">
                              Action Required
                            </Badge>
                          )}
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleNotification(notification.id)}
                            className="h-6 px-2 text-slate-400 hover:text-white"
                          >
                            {expandedNotifications.has(notification.id) ? 'Less' : 'More'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Expanded content */}
                  {expandedNotifications.has(notification.id) && (
                    <div className="mt-3 pt-3 border-t border-slate-700/30">
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          Decline
                        </Button>
                        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                          View Details
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {notificationList.length === 0 && (
          <div className="text-center py-8 text-slate-400">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No notifications</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
