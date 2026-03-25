import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatCurrency, formatDate } from '@/lib/utils'
import { TrendingUp, TrendingDown, Users, Gamepad2, DollarSign, Calendar, Download } from 'lucide-react'

// Mock statistical data
const overviewStats = [
  {
    title: 'Total Revenue',
    value: '$125,430',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    period: 'This month',
  },
  {
    title: 'Active Users',
    value: '8,456',
    change: '+8.2%',
    trend: 'up',
    icon: Users,
    period: 'This week',
  },
  {
    title: 'Games Played',
    value: '15,234',
    change: '-2.1%',
    trend: 'down',
    icon: Gamepad2,
    period: 'This week',
  },
  {
    title: 'Win Rate',
    value: '68.4%',
    change: '+1.3%',
    trend: 'up',
    icon: TrendingUp,
    period: 'Overall',
  },
]

const topPlayers = [
  { rank: 1, name: 'John Doe', gamesWon: 245, earnings: 15420, winRate: '89%' },
  { rank: 2, name: 'Jane Smith', gamesWon: 198, earnings: 12350, winRate: '85%' },
  { rank: 3, name: 'Mike Johnson', gamesWon: 167, earnings: 9870, winRate: '78%' },
  { rank: 4, name: 'Sarah Wilson', gamesWon: 134, earnings: 8234, winRate: '76%' },
  { rank: 5, name: 'Tom Brown', gamesWon: 112, earnings: 6789, winRate: '72%' },
]

const dailyStats = [
  { date: '2024-01-15', revenue: 4520, games: 156, users: 89 },
  { date: '2024-01-14', revenue: 3890, games: 142, users: 76 },
  { date: '2024-01-13', revenue: 5210, games: 178, users: 94 },
  { date: '2024-01-12', revenue: 4730, games: 165, users: 82 },
  { date: '2024-01-11', revenue: 3960, games: 134, users: 71 },
]

export default function StatisticsPage() {
  return (
    <DashboardLayout title="Statistics">
      <div className="space-y-6">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {overviewStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center space-x-2 text-xs">
                  {stat.trend === 'up' ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                  <span className="text-gray-500">{stat.period}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Revenue Trend</CardTitle>
                <Button variant="outline" size="sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  Last 30 days
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-purple-400 mx-auto mb-2" />
                  <p className="text-gray-500">Revenue Chart</p>
                  <p className="text-sm text-gray-400">Chart.js integration coming soon</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>User Activity</CardTitle>
                <Button variant="outline" size="sm">
                  <Calendar className="mr-2 h-4 w-4" />
                  Last 7 days
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                <div className="text-center">
                  <Users className="h-12 w-12 text-blue-400 mx-auto mb-2" />
                  <p className="text-gray-500">Activity Chart</p>
                  <p className="text-sm text-gray-400">Real-time data visualization</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Players */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Top Players</CardTitle>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rank</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead>Games Won</TableHead>
                  <TableHead>Earnings</TableHead>
                  <TableHead>Win Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topPlayers.map((player) => (
                  <TableRow key={player.rank}>
                    <TableCell>
                      <div className="flex items-center">
                        <span className="text-lg font-bold text-purple-600">#{player.rank}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{player.name}</div>
                    </TableCell>
                    <TableCell>{player.gamesWon.toLocaleString()}</TableCell>
                    <TableCell className="font-semibold text-green-600">
                      {formatCurrency(player.earnings)}
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold text-green-800">
                        {player.winRate}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Daily Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Games Played</TableHead>
                  <TableHead>Active Users</TableHead>
                  <TableHead>Avg per User</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dailyStats.map((day, index) => (
                  <TableRow key={index}>
                    <TableCell>{formatDate(new Date(day.date))}</TableCell>
                    <TableCell className="font-semibold text-green-600">
                      {formatCurrency(day.revenue)}
                    </TableCell>
                    <TableCell>{day.games}</TableCell>
                    <TableCell>{day.users}</TableCell>
                    <TableCell>
                      {formatCurrency(Math.round(day.revenue / day.users))}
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