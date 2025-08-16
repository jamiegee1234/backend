import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Plus, Search, Filter } from "lucide-react"

interface ClientManagementProps {
  gameEngine: any
  gameState: any
}

export function ClientManagement({ gameEngine, gameState }: ClientManagementProps) {
  const clients = gameState?.clients || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Client Management</span>
            </CardTitle>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Scout New Client</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search clients..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="h-4 w-4" />
              <span>Filter</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Client List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Clients ({clients.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {clients.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No clients yet</h3>
              <p className="text-gray-500 mb-4">
                Start building your roster by scouting for talented athletes
              </p>
              <Button>Scout for Clients</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {clients.map((client: any) => (
                <div key={client.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{client.name}</h3>
                      <p className="text-sm text-gray-500">
                        {client.sport} • {client.nationality} • Age {client.age}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline">{client.career_stage}</Badge>
                        <span className="text-sm text-gray-500">
                          Overall: {client.overall}/99
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-semibold">
                      ${client.market_value.toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-500">Market Value</p>
                    <div className="flex space-x-2 mt-2">
                      <Button size="sm" variant="outline">View Details</Button>
                      <Button size="sm" variant="outline">Manage</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scouting Section */}
      <Card>
        <CardHeader>
          <CardTitle>Scouting Network</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Youth Scouts</h4>
              <p className="text-sm text-gray-500 mb-3">Find young talent with high potential</p>
              <Button size="sm" variant="outline">Deploy Scouts</Button>
            </div>
            
            <div className="text-center p-4 border rounded-lg">
              <h4 className="font-medium mb-2">International Network</h4>
              <p className="text-sm text-gray-500 mb-3">Discover talent from around the world</p>
              <Button size="sm" variant="outline">Expand Network</Button>
            </div>
            
            <div className="text-center p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Free Agents</h4>
              <p className="text-sm text-gray-500 mb-3">Browse available players</p>
              <Button size="sm" variant="outline">View Market</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
