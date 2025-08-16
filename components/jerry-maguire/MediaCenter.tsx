import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Newspaper, Megaphone, TrendingUp, AlertTriangle } from "lucide-react"

interface MediaCenterProps {
  gameEngine: any
  gameState: any
}

export function MediaCenter({ gameEngine, gameState }: MediaCenterProps) {
  const newsEvents = gameState?.newsEvents || []

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Newspaper className="h-5 w-5" />
            <span>Media Center</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Megaphone className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Media Management</h3>
            <p className="text-gray-500 mb-4">
              Handle PR, media relations, and crisis management
            </p>
            <Button>Manage Media</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

