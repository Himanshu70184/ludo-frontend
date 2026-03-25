import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Search, Filter, Plus, Play, Pause, Square } from 'lucide-react'

// Mock data - replace with API calls later
const games = [
  {
    id: 'game_001',
    name: 'Classic Ludo',
    type: 'Public',
    entryFee: 100,
    maxPlayers: 4,
    currentPlayers: 3,
    status: 'Active',
    createdAt: new Date('2024-01-15T10:30:00'),
    creator: 'John Doe',
  },
  {
    id: 'game_002',
    name: 'Fast Track',
    type: 'Private',
    entryFee: 250,
    maxPlayers: 2,
    currentPlayers: 2,
    status: 'In Progress',
    createdAt: new Date('2024-01-15T09:45:00'),
    creator: 'Jane Smith',
  },
  {
    id: 'game_003',
    name: 'Championship',
    type: 'Tournament',
    entryFee: 500,
    maxPlayers: 8,
    currentPlayers: 6,
    status: 'Waiting',
    createdAt: new Date('2024-01-15T09:15:00'),
    creator: 'Mike Johnson',
  },
  {
    id: 'game_004',
    name: 'Quick Match',
    type: 'Public',
    entryFee: 50,
    maxPlayers: 4,
    currentPlayers: 4,
    status: 'Completed',
    createdAt: new Date('2024-01-15T08:30:00'),
    creator: 'Sarah Wilson',
  },
]

const gameStats = [
  { title: 'Total Games', value: '1,234', change: '+12%' },
  { title: 'Active Games', value: '89', change: '+8%' },
  { title: 'Completed Today', value: '156', change: '+15%' },
  { title: 'Avg Game Duration', value: '18m 24s', change: '-2%' },
]

export default function GamesPage() {
  return (
    <DashboardLayout title="Games">
      <div className="space-y-6">
        {/* Game Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gameStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from yesterday
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Game Management Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Game Management</CardTitle>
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
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Game
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Game Details</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Entry Fee</TableHead>
                  <TableHead>Players</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {games.map((game) => (
                  <TableRow key={game.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{game.name}</div>
                        <div className="text-sm text-gray-500">ID: {game.id}</div>
                        <div className="text-sm text-gray-500">by {game.creator}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          game.type === 'Public'
                            ? 'bg-blue-100 text-blue-800'
                            : game.type === 'Private'
                            ? 'bg-gray-100 text-gray-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {game.type}
                      </span>
                    </TableCell>
                    <TableCell>{formatCurrency(game.entryFee)}</TableCell>
                    <TableCell>{game.currentPlayers}/{game.maxPlayers}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          game.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : game.status === 'In Progress'
                            ? 'bg-yellow-100 text-yellow-800'
                            : game.status === 'Waiting'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {game.status}
                      </span>
                    </TableCell>
                    <TableCell>{formatDateTime(game.createdAt)}</TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        {game.status === 'Active' && (
                          <Button variant="ghost" size="sm">
                            <Pause className="h-4 w-4" />
                          </Button>
                        )}
                        {game.status === 'Waiting' && (
                          <Button variant="ghost" size="sm">
                            <Play className="h-4 w-4" />
                          </Button>
                        )}
                        <Button variant="ghost" size="sm">
                          <Square className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Game Analytics */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Game Types Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Game Types Chart Placeholder</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Game Duration Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Duration Analytics Placeholder</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}