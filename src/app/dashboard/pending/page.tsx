import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Clock, CheckCircle, AlertTriangle, XCircle, Search, Filter, Eye, MoreHorizontal } from 'lucide-react'

// Mock pending items data
const pendingStats = [
  { title: 'Total Pending', value: '145', change: '+23', icon: Clock },
  { title: 'High Priority', value: '12', change: '+3', icon: AlertTriangle },
  { title: 'Resolved Today', value: '34', change: '+8', icon: CheckCircle },
  { title: 'Overdue Items', value: '7', change: '-2', icon: XCircle },
]

const pendingItems = [
  {
    id: 'PEN-001',
    type: 'User Verification',
    user: 'John Doe',
    description: 'KYC document verification pending',
    priority: 'High',
    status: 'Pending Review',
    assignedTo: 'Verification Team',
    createdAt: new Date('2024-01-15T08:30:00'),
    dueDate: new Date('2024-01-16T18:00:00'),
    category: 'Verification',
    amount: null,
  },
  {
    id: 'PEN-002',
    type: 'Withdrawal Request',
    user: 'Jane Smith',
    description: 'Withdrawal of $500 pending approval',
    priority: 'Medium',
    status: 'Pending Approval',
    assignedTo: 'Finance Team',
    createdAt: new Date('2024-01-15T10:15:00'),
    dueDate: new Date('2024-01-17T12:00:00'),
    category: 'Finance',
    amount: 500,
  },
  {
    id: 'PEN-003',
    type: 'Game Dispute',
    user: 'Mike Johnson',
    description: 'Player reporting unfair game outcome',
    priority: 'High',
    status: 'Under Investigation',
    assignedTo: 'Game Team',
    createdAt: new Date('2024-01-14T16:45:00'),
    dueDate: new Date('2024-01-16T16:00:00'),
    category: 'Support',
    amount: 250,
  },
  {
    id: 'PEN-004',
    type: 'Account Suspension',
    user: 'Sarah Wilson',
    description: 'Review suspension for policy violation',
    priority: 'Medium',
    status: 'Pending Review',
    assignedTo: 'Compliance Team',
    createdAt: new Date('2024-01-14T14:20:00'),
    dueDate: new Date('2024-01-18T10:00:00'),
    category: 'Compliance',
    amount: null,
  },
  {
    id: 'PEN-005',
    type: 'Refund Request',
    user: 'Tom Brown',
    description: 'Game entry fee refund pending',
    priority: 'Low',
    status: 'Pending Processing',
    assignedTo: 'Finance Team',
    createdAt: new Date('2024-01-14T11:30:00'),
    dueDate: new Date('2024-01-20T14:00:00'),
    category: 'Finance',
    amount: 100,
  },
  {
    id: 'PEN-006',
    type: 'Payment Verification',
    user: 'Lisa Davis',
    description: 'Large deposit verification required',
    priority: 'High',
    status: 'Pending Verification',
    assignedTo: 'Security Team',
    createdAt: new Date('2024-01-13T09:45:00'),
    dueDate: new Date('2024-01-15T15:00:00'),
    category: 'Security',
    amount: 2000,
  },
]

const pendingCategories = [
  { category: 'Verification', count: 23, color: 'bg-blue-100 text-blue-800' },
  { category: 'Finance', count: 45, color: 'bg-green-100 text-green-800' },
  { category: 'Support', count: 34, color: 'bg-yellow-100 text-yellow-800' },
  { category: 'Compliance', count: 18, color: 'bg-red-100 text-red-800' },
  { category: 'Security', count: 25, color: 'bg-purple-100 text-purple-800' },
]

const isOverdue = (dueDate: Date) => {
  return new Date() > dueDate
}

const getDaysUntilDue = (dueDate: Date) => {
  const now = new Date()
  const diffTime = dueDate.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export default function PendingPage() {
  return (
    <DashboardLayout title="Pending">
      <div className="space-y-6">
        {/* Pending Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pendingStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${
                  stat.title === 'Overdue Items' ? 'text-red-600' : 'text-purple-600'
                }`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs ${
                  stat.change.startsWith('-') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change} from yesterday
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Category Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Items by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
              {pendingCategories.map((cat, index) => (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700">{cat.category}</p>
                  <p className="text-2xl font-bold text-gray-900">{cat.count}</p>
                  <span className={`inline-block mt-2 text-xs px-2 py-1 rounded ${cat.color}`}>
                    Pending
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Items Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pending Items</CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search pending items..."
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
                  <TableHead>Item Details</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Type & Category</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-purple-600">{item.id}</div>
                        <div className="text-sm">{item.type}</div>
                        <div className="text-xs text-gray-500 max-w-48 truncate" title={item.description}>
                          {item.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{item.user}</div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="text-sm font-medium">{item.type}</div>
                        <span className={`inline-block mt-1 text-xs px-2 py-1 rounded ${
                          pendingCategories.find(cat => cat.category === item.category)?.color || 'bg-gray-100 text-gray-800'
                        }`}>
                          {item.category}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {item.amount ? (
                        <span className="font-semibold">{formatCurrency(item.amount)}</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          item.priority === 'High'
                            ? 'bg-red-100 text-red-800'
                            : item.priority === 'Medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {item.priority}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex rounded-full px-2 text-xs font-semibold leading-5 bg-blue-100 text-blue-800">
                        {item.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{item.assignedTo}</div>
                    </TableCell>
                    <TableCell>
                      <div className={`text-sm ${isOverdue(item.dueDate) ? 'text-red-600 font-medium' : ''}`}>
                        {formatDateTime(item.dueDate)}
                        {isOverdue(item.dueDate) ? (
                          <div className="text-xs text-red-500">Overdue</div>
                        ) : (
                          <div className="text-xs text-gray-500">
                            {getDaysUntilDue(item.dueDate)} days left
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions & Reminders */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <CheckCircle className="mr-2 h-4 w-4" />
                Bulk Approve Selected
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Escalate Overdue Items
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Clock className="mr-2 h-4 w-4" />
                Send Due Date Reminders
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <XCircle className="mr-2 h-4 w-4" />
                Review Failed Items
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pending Reminders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <span className="font-medium text-red-800">7 Items Overdue</span>
                </div>
                <p className="text-sm text-red-600 mt-1">
                  Immediate attention required for overdue items
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800">12 Items Due Today</span>
                </div>
                <p className="text-sm text-yellow-600 mt-1">
                  Review and process items due today
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800">15 High Priority</span>
                </div>
                <p className="text-sm text-blue-600 mt-1">
                  High priority items need attention
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}