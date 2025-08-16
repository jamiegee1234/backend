'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Server,
  Database,
  Globe,
  Zap,
  Shield,
  BarChart3,
  Settings,
  Play,
  Pause,
  Stop
} from 'lucide-react'

// ============================================================================
// INTEGRATION STATUS DASHBOARD
// ============================================================================
// Monitors the health and status of all integrated engines
// ============================================================================

interface EngineStatus {
  name: string
  status: 'online' | 'offline' | 'error' | 'initializing'
  health: number // 0-100
  lastSeen: string
  errorCount: number
  responseTime: number // ms
  uptime: string
}

interface IntegrationStatus {
  overall: 'healthy' | 'degraded' | 'critical' | 'unknown'
  engines: EngineStatus[]
  eventBus: {
    status: 'active' | 'inactive' | 'error'
    eventsProcessed: number
    eventsInQueue: number
    deadLetterQueue: number
  }
  workflows: {
    active: number
    completed: number
    failed: number
    successRate: number
  }
  systemMetrics: {
    cpu: number
    memory: number
    database: number
    apiLatency: number
  }
}

export default function IntegrationStatusDashboard() {
  const [status, setStatus] = useState<IntegrationStatus | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [selectedEngine, setSelectedEngine] = useState<string>('all')

  // Mock data for demonstration - replace with actual API calls
  const mockStatus: IntegrationStatus = {
    overall: 'healthy',
    engines: [
      {
        name: 'Main Boxing Engine',
        status: 'online',
        health: 95,
        lastSeen: new Date().toISOString(),
        errorCount: 0,
        responseTime: 45,
        uptime: '7d 14h 32m'
      },
      {
        name: 'Fight Simulation Engine',
        status: 'online',
        health: 98,
        lastSeen: new Date().toISOString(),
        errorCount: 0,
        responseTime: 23,
        uptime: '7d 14h 32m'
      },
      {
        name: 'Hype Engine',
        status: 'online',
        health: 92,
        lastSeen: new Date().toISOString(),
        errorCount: 1,
        responseTime: 67,
        uptime: '7d 14h 32m'
      },
      {
        name: 'Scouting Engine',
        status: 'online',
        health: 89,
        lastSeen: new Date().toISOString(),
        errorCount: 2,
        responseTime: 89,
        uptime: '7d 14h 32m'
      },
      {
        name: 'Multi-Sport Expansion Engine',
        status: 'online',
        health: 96,
        lastSeen: new Date().toISOString(),
        errorCount: 0,
        responseTime: 34,
        uptime: '7d 14h 32m'
      },
      {
        name: 'Dream World Engine',
        status: 'online',
        health: 91,
        lastSeen: new Date().toISOString(),
        errorCount: 1,
        responseTime: 78,
        uptime: '7d 14h 32m'
      }
    ],
    eventBus: {
      status: 'active',
      eventsProcessed: 15420,
      eventsInQueue: 3,
      deadLetterQueue: 0
    },
    workflows: {
      active: 2,
      completed: 1247,
      failed: 8,
      successRate: 99.4
    },
    systemMetrics: {
      cpu: 23,
      memory: 67,
      database: 89,
      apiLatency: 45
    }
  }

  useEffect(() => {
    loadStatus()
    
    if (autoRefresh) {
      const interval = setInterval(loadStatus, 30000) // Refresh every 30 seconds
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const loadStatus = async () => {
    try {
      setIsLoading(true)
      // TODO: Replace with actual API call to integration wiring status endpoint
      // const response = await fetch('/api/integration/status')
      // const data = await response.json()
      // setStatus(data)
      
      // For now, use mock data
      setStatus(mockStatus)
    } catch (error) {
      console.error('Failed to load integration status:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getOverallStatusColor = (overall: string) => {
    switch (overall) {
      case 'healthy': return 'text-green-600'
      case 'degraded': return 'text-yellow-600'
      case 'critical': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getEngineStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'offline': return <XCircle className="w-5 h-5 text-red-500" />
      case 'error': return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      case 'initializing': return <RefreshCw className="w-5 h-5 text-blue-500 animate-spin" />
      default: return <XCircle className="w-5 h-5 text-gray-500" />
    }
  }

  const getEngineStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800'
      case 'offline': return 'bg-red-100 text-red-800'
      case 'error': return 'bg-yellow-100 text-yellow-800'
      case 'initializing': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-green-600'
    if (health >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const filteredEngines = selectedEngine === 'all' 
    ? status?.engines 
    : status?.engines.filter(engine => engine.name === selectedEngine)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-500" />
        <span className="ml-2">Loading integration status...</span>
      </div>
    )
  }

  if (!status) {
    return (
      <div className="p-8 text-center">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Status Unavailable</h2>
        <p className="text-gray-600 mb-4">Unable to load integration status</p>
        <Button onClick={loadStatus} variant="outline">
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Integration Status Dashboard</h1>
          <p className="text-gray-600">Monitor the health and performance of all integrated engines</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            onClick={loadStatus}
            variant="outline"
            size="sm"
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            onClick={() => setAutoRefresh(!autoRefresh)}
            variant={autoRefresh ? 'default' : 'outline'}
            size="sm"
          >
            {autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}
          </Button>
        </div>
      </div>

      {/* Overall Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            Overall System Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getOverallStatusColor(status.overall)}`}>
                {status.overall.toUpperCase()}
              </div>
              <p className="text-sm text-gray-600">System Health</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">
                {status.engines.filter(e => e.status === 'online').length}/{status.engines.length}
              </div>
              <p className="text-sm text-gray-600">Engines Online</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">
                {status.workflows.successRate}%
              </div>
              <p className="text-sm text-gray-600">Workflow Success Rate</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">
                {status.eventBus.eventsProcessed.toLocaleString()}
              </div>
              <p className="text-sm text-gray-600">Events Processed</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultValue="engines" className="space-y-4">
        <TabsList>
          <TabsTrigger value="engines">Engine Status</TabsTrigger>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="events">Event Bus</TabsTrigger>
          <TabsTrigger value="metrics">System Metrics</TabsTrigger>
        </TabsList>

        {/* Engine Status Tab */}
        <TabsContent value="engines" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Engine Status</span>
                <select
                  value={selectedEngine}
                  onChange={(e) => setSelectedEngine(e.target.value)}
                  className="px-3 py-1 border rounded-md text-sm"
                >
                  <option value="all">All Engines</option>
                  {status.engines.map(engine => (
                    <option key={engine.name} value={engine.name}>
                      {engine.name}
                    </option>
                  ))}
                </select>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredEngines?.map((engine) => (
                  <div key={engine.name} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        {getEngineStatusIcon(engine.status)}
                        <h3 className="font-semibold">{engine.name}</h3>
                        <Badge className={getEngineStatusColor(engine.status)}>
                          {engine.status}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${getHealthColor(engine.health)}`}>
                          {engine.health}%
                        </div>
                        <div className="text-sm text-gray-600">Health</div>
                      </div>
                    </div>
                    
                    <Progress value={engine.health} className="mb-3" />
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600">Response Time</div>
                        <div className="font-medium">{engine.responseTime}ms</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Uptime</div>
                        <div className="font-medium">{engine.uptime}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Last Seen</div>
                        <div className="font-medium">
                          {new Date(engine.lastSeen).toLocaleTimeString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600">Errors</div>
                        <div className="font-medium">{engine.errorCount}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workflows Tab */}
        <TabsContent value="workflows" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Workflow Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {status.workflows.active}
                  </div>
                  <p className="text-sm text-gray-600">Active</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {status.workflows.completed}
                  </div>
                  <p className="text-sm text-gray-600">Completed</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">
                    {status.workflows.failed}
                  </div>
                  <p className="text-sm text-gray-600">Failed</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {status.workflows.successRate}%
                  </div>
                  <p className="text-sm text-gray-600">Success Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Event Bus Tab */}
        <TabsContent value="events" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Event Bus Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {status.eventBus.status}
                  </div>
                  <p className="text-sm text-gray-600">Status</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {status.eventBus.eventsProcessed.toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600">Processed</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-600">
                    {status.eventBus.eventsInQueue}
                  </div>
                  <p className="text-sm text-gray-600">In Queue</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">
                    {status.eventBus.deadLetterQueue}
                  </div>
                  <p className="text-sm text-gray-600">DLQ</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Metrics Tab */}
        <TabsContent value="metrics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                System Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {status.systemMetrics.cpu}%
                  </div>
                  <p className="text-sm text-gray-600">CPU Usage</p>
                  <Progress value={status.systemMetrics.cpu} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {status.systemMetrics.memory}%
                  </div>
                  <p className="text-sm text-gray-600">Memory Usage</p>
                  <Progress value={status.systemMetrics.memory} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {status.systemMetrics.database}%
                  </div>
                  <p className="text-sm text-gray-600">Database</p>
                  <Progress value={status.systemMetrics.database} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">
                    {status.systemMetrics.apiLatency}ms
                  </div>
                  <p className="text-sm text-gray-600">API Latency</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500">
        Last updated: {new Date().toLocaleString()}
        {autoRefresh && ' • Auto-refresh enabled'}
      </div>
    </div>
  )
}
