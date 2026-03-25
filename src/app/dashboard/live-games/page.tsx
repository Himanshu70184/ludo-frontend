import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Eye, StopCircle, AlertTriangle, Search, Filter } from 'lucide-react'

// Mock data for live games
const liveGames = [
  {
    id: 'live_001',
    players: ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'],
    currentTurn: 'John Doe',
    gameType: 'Classic Ludo',
    entryFee: 100,
    duration: '12:34',
    status: 'Active',
    spectators: 25,
    startTime: new Date('2024-01-15T10:30:00'),
  },
  {
    id: 'live_002',
    players: ['Tom Brown', 'Lisa Davis'],
    currentTurn: 'Lisa Davis',
    gameType: 'Fast Track',
    entryFee: 250,
    duration: '08:15',
    status: 'Active',
    spectators: 12,
    startTime: new Date('2024-01-15T11:15:00'),
  },
  {
    id: 'live_003',
    players: ['Alex Wilson', 'Emma Thompson', 'Chris Lee'],
    currentTurn: 'Chris Lee',
    gameType: 'Tournament',
    entryFee: 500,
    duration: '25:42',
    status: 'Active',
    spectators: 45,
    startTime: new Date('2024-01-15T09:45:00'),
  },
  {
    id: 'live_004',
    players: ['David Miller', 'Sophie Clark'],
    currentTurn: 'Sophie Clark',
    gameType: 'Quick Match',
    entryFee: 50,
    duration: '05:28',
    status: 'Paused',
    spectators: 8,
    startTime: new Date('2024-01-15T11:45:00'),
  },
]

const liveStats = [
  { title: 'Live Games', value: '89', change: '+5' },
  { title: 'Active Players', value: '324', change: '+12' },
  { title: 'Total Spectators', value: '156', change: '+8' },
  { title: 'Avg Game Duration', value: '14m 22s', change: '+2m' },
]

export default function LiveGamesPage() {
  return (
    <DashboardLayout title="Live Games">
      <div className="space-y-6">
        {/* Live Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {liveStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-600">
                  {stat.change} since last hour
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Live Games Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Live Games Monitor
              </CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search live games..."
                    className="w-64 rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
                <Button variant="outline">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Auto Refresh
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Game Details</TableHead>
                  <TableHead>Players</TableHead>
                  <TableHead>Current Turn</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Entry Fee</TableHead>
                  <TableHead>Spectators</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {liveGames.map((game) => (
                  <TableRow key={game.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{game.gameType}</div>
                        <div className="text-sm text-gray-500">ID: {game.id}</div>
                        <div className="text-sm text-gray-500">
                          Started: {formatDateTime(game.startTime)}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-32">
                        {game.players.map((player, index) => (
                          <div key={index} className="text-sm">
                            {player}
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                        {game.currentTurn}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">{game.duration}</span>
                    </TableCell>
                    <TableCell>{formatCurrency(game.entryFee)}</TableCell>
                    <TableCell>
                      <span className="flex items-center text-sm">
                        <Eye className="mr-1 h-3 w-3" />
                        {game.spectators}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          game.status === 'Active'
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
                          <StopCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Live Game Analytics */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Player Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Real-time Activity Chart Placeholder</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Game Duration Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Duration Distribution Chart</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>System Health Monitor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-green-800">Server Status</p>
                  <p className="text-2xl font-bold text-green-900">Online</p>
                </div>
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-blue-800">Response Time</p>
                  <p className="text-2xl font-bold text-blue-900">120ms</p>
                </div>
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-purple-800">Active Connections</p>
                  <p className="text-2xl font-bold text-purple-900">324</p>
                </div>
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}