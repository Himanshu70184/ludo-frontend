import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Shield, Users, Gamepad2, AlertTriangle, Search, Filter, Eye, Ban, CheckCircle } from 'lucide-react'

const adminStats = [
  { title: 'Total Games', value: '5,678', change: '+15%', icon: Gamepad2 },
  { title: 'Flagged Games', value: '23', change: '+3', icon: AlertTriangle },
  { title: 'Monitored Users', value: '456', change: '+12', icon: Users },
  { title: 'Admin Actions', value: '89', change: '+7', icon: Shield },
]

const adminGames = [
  {
    id: 'AG-001',
    gameName: 'Championship Round',
    host: 'John Doe',
    players: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'],
    entryFee: 500,
    status: 'In Progress',
    flagReason: 'High stakes monitoring',
    priority: 'High',
    createdAt: new Date('2024-01-15T10:30:00'),
    duration: '45:32',
    adminNotes: 'Monitoring for suspicious activity',
  },
  {
    id: 'AG-002',
    gameName: 'Quick Match',
    host: 'Tom Brown',
    players: ['Tom Brown', 'Lisa Davis'],
    entryFee: 100,
    status: 'Completed',
    flagReason: 'User report',
    priority: 'Medium',
    createdAt: new Date('2024-01-15T09:15:00'),
    duration: '23:45',
    adminNotes: 'Resolved - False alarm',
  },
]

export default function AdminGamesPage() {
  return (
    <DashboardLayout title="Admin Games">
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {adminStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-600">{stat.change} from last month</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Admin Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              <Button className="w-full justify-start" variant="outline">
                <Shield className="mr-2 h-4 w-4" />
                Flag Game
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Ban className="mr-2 h-4 w-4" />
                Suspend Game
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Start Investigation
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve Game
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Flagged Games</CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search games..."
                    className="w-64 rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Game Details</TableHead>
                  <TableHead>Host & Players</TableHead>
                  <TableHead>Entry Fee</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {adminGames.map((game) => (
                  <TableRow key={game.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-purple-600">{game.id}</div>
                        <div className="text-sm">{game.gameName}</div>
                        <div className="text-xs text-gray-500">
                          {formatDateTime(game.createdAt)}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{game.host}</div>
                        <div className="text-sm text-gray-600">
                          {game.players.length} players
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">{formatCurrency(game.entryFee)}</span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          game.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : game.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {game.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Ban className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}