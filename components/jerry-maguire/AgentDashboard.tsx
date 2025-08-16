import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Trophy, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Star, 
  Target,
  Briefcase,
  MapPin,
  Mail,
  Phone
} from "lucide-react"

interface AgentDashboardProps {
  gameEngine: any
  gameState: any
}

export function AgentDashboard({ gameEngine, gameState }: AgentDashboardProps) {
  const currentAgent = gameEngine?.getAgentManager()?.getCurrentAgent()
  const clients = gameState?.clients || []
  const contracts = gameState?.contracts || []
  const endorsements = gameState?.endorsements || []

  if (!currentAgent) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No agent selected</p>
      </div>
    )
  }

  const activeContracts = contracts.filter((c: any) => c.status === 'active')
  const activeEndorsements = endorsements.filter((e: any) => e.status === 'active')
  const totalContractValue = activeContracts.reduce((sum: number, contract: any) => 
    sum + (contract.wage_weekly * 52 * contract.years), 0
  )
  const totalEndorsementValue = activeEndorsements.reduce((sum: number, endorsement: any) => 
    sum + endorsement.deal_value, 0
  )

  return (
    <div className="space-y-6">
      {/* Agent Profile Header */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-blue-900">{currentAgent.name}</CardTitle>
                <p className="text-blue-700">{currentAgent.agency_name}</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-blue-600">
                  <span className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{currentAgent.office_location}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span>{currentAgent.email}</span>
                  </span>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-900">
                ${currentAgent.funds.toLocaleString()}
              </div>
              <p className="text-blue-700">Available Funds</p>
              <Badge variant="secondary" className="mt-2">
                Reputation: {currentAgent.reputation}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clients.length}</div>
            <p className="text-xs text-muted-foreground">
              {currentAgent.max_clients - clients.length} slots available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Contracts</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeContracts.length}</div>
            <p className="text-xs text-muted-foreground">
              ${totalContractValue.toLocaleString()} total value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Endorsements</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeEndorsements.length}</div>
            <p className="text-xs text-muted-foreground">
              ${totalEndorsementValue.toLocaleString()} total value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(currentAgent.total_earnings / 12).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              ${currentAgent.total_earnings.toLocaleString()} total earned
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Skills & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Agent Skills</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Charisma</span>
                <span>{currentAgent.charisma}/100</span>
              </div>
              <Progress value={currentAgent.charisma} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Negotiation</span>
                <span>{currentAgent.negotiation_skill}/100</span>
              </div>
              <Progress value={currentAgent.negotiation_skill} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Media Savvy</span>
                <span>{currentAgent.media_savvy}/100</span>
              </div>
              <Progress value={currentAgent.media_savvy} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Performance Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm">Success Rate</span>
              <span className="font-medium">
                {clients.length > 0 ? Math.round((activeContracts.length / clients.length) * 100) : 0}%
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-sm">Client Retention</span>
              <span className="font-medium">
                {clients.length > 0 ? Math.round((clients.length / Math.max(1, clients.length)) * 100) : 0}%
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-sm">Market Position</span>
              <span className="font-medium">
                {currentAgent.reputation >= 80 ? 'Elite' : 
                 currentAgent.reputation >= 60 ? 'Established' : 
                 currentAgent.reputation >= 40 ? 'Rising' : 'Newcomer'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Users className="h-6 w-6" />
              <span className="text-sm">Scout Clients</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Briefcase className="h-6 w-6" />
              <span className="text-sm">Negotiate</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <Star className="h-6 w-6" />
              <span className="text-sm">Find Sponsors</span>
            </Button>
            
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span className="text-sm">Invest</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {clients.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No recent activity. Start by scouting for clients!
              </p>
            ) : (
              clients.slice(0, 5).map((client: any) => (
                <div key={client.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-gray-500">{client.sport} • {client.nationality}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">${client.market_value.toLocaleString()}</p>
                    <Badge variant="outline">{client.career_stage}</Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
