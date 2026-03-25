import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatDateTime } from '@/lib/utils'
import { Search, Filter, MoreHorizontal } from 'lucide-react'

// Mock data - replace with API calls later
const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    status: 'Active',
    totalGames: 45,
    winRate: '72%',
    balance: '$1,250.00',
    lastLogin: new Date('2024-01-15T08:30:00'),
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    status: 'Active',
    totalGames: 32,
    winRate: '68%',
    balance: '$890.50',
    lastLogin: new Date('2024-01-15T07:45:00'),
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike@example.com',
    status: 'Inactive',
    totalGames: 15,
    winRate: '60%',
    balance: '$450.25',
    lastLogin: new Date('2024-01-14T16:20:00'),
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    status: 'Active',
    totalGames: 67,
    winRate: '75%',
    balance: '$2,150.75',
    lastLogin: new Date('2024-01-15T09:10:00'),
  },
  {
    id: 5,
    name: 'Tom Brown',
    email: 'tom@example.com',
    status: 'Suspended',
    totalGames: 28,
    winRate: '45%',
    balance: '$125.00',
    lastLogin: new Date('2024-01-13T14:30:00'),
  },
]

const userStats = [
  { title: 'Total Users', value: '12,345', change: '+2.5%' },
  { title: 'Active Users', value: '8,456', change: '+5.2%' },
  { title: 'New Registrations', value: '123', change: '+18.6%' },
  { title: 'Avg. Session Time', value: '24m 35s', change: '+3.1%' },
]

export default function UserDashboardPage() {
  return (
    <DashboardLayout title="User Dashboard">
      <div className="space-y-6">
        {/* User Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {userStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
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

        {/* User Management Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>User Management</CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    className="w-64 rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
                <Button>Add User</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Games Played</TableHead>
                  <TableHead>Win Rate</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          user.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : user.status === 'Inactive'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {user.status}
                      </span>
                    </TableCell>
                    <TableCell>{user.totalGames}</TableCell>
                    <TableCell>{user.winRate}</TableCell>
                    <TableCell>{user.balance}</TableCell>
                    <TableCell>{formatDateTime(user.lastLogin)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* User Activity Chart */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>User Registration Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Registration Chart Placeholder</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Activity Heat Map</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Activity Heat Map Placeholder</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}