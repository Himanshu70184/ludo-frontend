import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Users, Gamepad2, TrendingUp, DollarSign } from 'lucide-react'

// Mock data - replace with API calls later
const stats = [
  {
    title: 'Total Users',
    value: '12,345',
    change: '+2.5%',
    icon: Users,
    color: 'text-blue-600',
  },
  {
    title: 'Active Games',
    value: '89',
    change: '+12%',
    icon: Gamepad2,
    color: 'text-green-600',
  },
  {
    title: 'Revenue',
    value: '$45,678',
    change: '+8.2%',
    icon: DollarSign,
    color: 'text-purple-600',
  },
  {
    title: 'Win Rate',
    value: '68.4%',
    change: '+1.2%',
    icon: TrendingUp,
    color: 'text-orange-600',
  },
]

const recentGames = [
  {
    id: 'game_001',
    player1: 'John Doe',
    player2: 'Jane Smith',
    status: 'Completed',
    winner: 'John Doe',
    amount: 100,
    createdAt: new Date('2024-01-15T10:30:00'),
  },
  {
    id: 'game_002',
    player1: 'Mike Johnson',
    player2: 'Sarah Wilson',
    status: 'In Progress',
    winner: '-',
    amount: 250,
    createdAt: new Date('2024-01-15T09:45:00'),
  },
  {
    id: 'game_003',
    player1: 'Tom Brown',
    player2: 'Lisa Davis',
    status: 'Completed',
    winner: 'Lisa Davis',
    amount: 150,
    createdAt: new Date('2024-01-15T09:15:00'),
  },
]

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-600">
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Revenue Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Revenue Chart Placeholder</p>
              </div>
            </CardContent>
          </Card>

          {/* User Activity Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>User Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Activity Chart Placeholder</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Games Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Games</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Game ID</TableHead>
                  <TableHead>Players</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Winner</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentGames.map((game) => (
                  <TableRow key={game.id}>
                    <TableCell className="font-medium">{game.id}</TableCell>
                    <TableCell>{game.player1} vs {game.player2}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          game.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {game.status}
                      </span>
                    </TableCell>
                    <TableCell>{game.winner}</TableCell>
                    <TableCell>{formatCurrency(game.amount)}</TableCell>
                    <TableCell>{formatDateTime(game.createdAt)}</TableCell>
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