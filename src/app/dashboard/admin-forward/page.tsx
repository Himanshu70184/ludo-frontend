import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatDateTime } from '@/lib/utils'
import { Forward, Send, Users, MessageSquare, Search, Filter, ArrowRight, CheckCircle } from 'lucide-react'

// Mock admin forward data
const forwardStats = [
  { title: 'Total Forwards', value: '234', change: '+18', icon: Forward },
  { title: 'Pending Forwards', value: '12', change: '+3', icon: MessageSquare },
  { title: 'Forwarded Users', value: '89', change: '+7', icon: Users },
  { title: 'Success Rate', value: '94%', change: '+2%', icon: CheckCircle },
]

const forwardRequests = [
  {
    id: 'FWD-001',
    fromUser: 'John Doe',
    toUser: 'Jane Smith',
    type: 'Game Invitation',
    message: 'Join me for a quick Ludo match!',
    status: 'Pending',
    priority: 'Medium',
    createdAt: new Date('2024-01-15T10:30:00'),
    forwardedBy: 'Admin User',
    category: 'Game',
  },
  {
    id: 'FWD-002',
    fromUser: 'Mike Johnson',
    toUser: 'Sarah Wilson',
    type: 'Payment Request',
    message: 'Settlement for yesterday\'s tournament',
    status: 'Completed',
    priority: 'High',
    createdAt: new Date('2024-01-15T09:15:00'),
    forwardedBy: 'Support Team',
    category: 'Payment',
  },
  {
    id: 'FWD-003',
    fromUser: 'Tom Brown',
    toUser: 'Lisa Davis',
    type: 'Support Message',
    message: 'Technical assistance required for account',
    status: 'In Progress',
    priority: 'High',
    createdAt: new Date('2024-01-14T16:20:00'),
    forwardedBy: 'Admin User',
    category: 'Support',
  },
  {
    id: 'FWD-004',
    fromUser: 'Alex Wilson',
    toUser: 'Emma Thompson',
    type: 'Tournament Invite',
    message: 'Championship registration closing soon',
    status: 'Failed',
    priority: 'Low',
    createdAt: new Date('2024-01-14T14:45:00'),
    forwardedBy: 'System',
    category: 'Tournament',
  },
  {
    id: 'FWD-005',
    fromUser: 'Chris Lee',
    toUser: 'David Miller',
    type: 'Game Result',
    message: 'Match result notification and winnings',
    status: 'Completed',
    priority: 'Medium',
    createdAt: new Date('2024-01-14T11:30:00'),
    forwardedBy: 'Auto System',
    category: 'Notification',
  },
]

const quickForwardTemplates = [
  {
    name: 'Game Invitation',
    template: 'You have been invited to join a game. Click to accept.',
    category: 'Game',
    uses: 145,
  },
  {
    name: 'Payment Notification',
    template: 'Your payment has been processed. Check your account.',
    category: 'Payment',
    uses: 89,
  },
  {
    name: 'Tournament Alert',
    template: 'Tournament starting soon. Join now to participate.',
    category: 'Tournament',
    uses: 67,
  },
  {
    name: 'Support Response',
    template: 'Your support ticket has been updated. Please review.',
    category: 'Support',
    uses: 43,
  },
]

export default function AdminForwardPage() {
  return (
    <DashboardLayout title="Admin Forward">
      <div className="space-y-6">
        {/* Forward Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {forwardStats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-600">
                  {stat.change} this week
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create New Forward */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Send className="mr-2 h-5 w-5 text-purple-600" />
              Create New Forward
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From User
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  placeholder="Enter username or email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To User
                </label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  placeholder="Enter recipient username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Forward Type
                </label>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500">
                  <option>Game Invitation</option>
                  <option>Payment Request</option>
                  <option>Support Message</option>
                  <option>Tournament Invite</option>
                  <option>Game Result</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  placeholder="Enter the message to forward..."
                />
              </div>
              <div className="md:col-span-2 flex justify-end space-x-2">
                <Button variant="outline">Save as Template</Button>
                <Button>
                  <Send className="mr-2 h-4 w-4" />
                  Send Forward
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Forward History */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Forward History</CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search forwards..."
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
                  <TableHead>Forward ID</TableHead>
                  <TableHead>From → To</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Forwarded By</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {forwardRequests.map((forward) => (
                  <TableRow key={forward.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-purple-600">{forward.id}</div>
                        <div className="text-sm text-gray-500">{forward.category}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">{forward.fromUser}</span>
                        <ArrowRight className="h-3 w-3 text-gray-400" />
                        <span className="text-sm font-medium">{forward.toUser}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{forward.type}</span>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-48 truncate text-sm" title={forward.message}>
                        {forward.message}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          forward.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : forward.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : forward.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {forward.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          forward.priority === 'High'
                            ? 'bg-red-100 text-red-800'
                            : forward.priority === 'Medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {forward.priority}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{forward.forwardedBy}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{formatDateTime(forward.createdAt)}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                        {forward.status === 'Pending' && (
                          <Button variant="ghost" size="sm">
                            Retry
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Templates & Analytics */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Forward Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quickForwardTemplates.map((template, index) => (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{template.name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">{template.uses} uses</span>
                        <Button variant="ghost" size="sm">
                          Use
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{template.template}</p>
                    <span className="inline-block mt-2 text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                      {template.category}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Forward Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm text-green-800">Success Rate</p>
                    <p className="text-2xl font-bold text-green-900">94%</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm text-blue-800">Avg Response Time</p>
                    <p className="text-2xl font-bold text-blue-900">2m 34s</p>
                  </div>
                  <MessageSquare className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm text-purple-800">Most Used Type</p>
                    <p className="text-lg font-bold text-purple-900">Game Invitation</p>
                  </div>
                  <Forward className="h-8 w-8 text-purple-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm text-yellow-800">Peak Hours</p>
                    <p className="text-lg font-bold text-yellow-900">2PM - 4PM</p>
                  </div>
                  <Users className="h-8 w-8 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}