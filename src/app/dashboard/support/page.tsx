import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatDateTime } from '@/lib/utils'
import { MessageSquare, Clock, CheckCircle, AlertTriangle, User, Search, Filter, Plus } from 'lucide-react'

// Mock support ticket data
const supportTickets = [
  {
    id: 'TKT-001',
    user: 'John Doe',
    email: 'john@example.com',
    subject: 'Payment not processed',
    status: 'Open',
    priority: 'High',
    category: 'Payment',
    created: new Date('2024-01-15T10:30:00'),
    lastUpdate: new Date('2024-01-15T14:22:00'),
    agent: 'Sarah Wilson',
  },
  {
    id: 'TKT-002',
    user: 'Jane Smith',
    email: 'jane@example.com',
    subject: 'Cannot join game room',
    status: 'In Progress',
    priority: 'Medium',
    category: 'Technical',
    created: new Date('2024-01-15T09:15:00'),
    lastUpdate: new Date('2024-01-15T13:45:00'),
    agent: 'Mike Johnson',
  },
  {
    id: 'TKT-003',
    user: 'Tom Brown',
    email: 'tom@example.com',
    subject: 'Account verification issue',
    status: 'Resolved',
    priority: 'Low',
    category: 'Account',
    created: new Date('2024-01-14T16:20:00'),
    lastUpdate: new Date('2024-01-15T10:10:00'),
    agent: 'Lisa Davis',
  },
  {
    id: 'TKT-004',
    user: 'Emma Wilson',
    email: 'emma@example.com',
    subject: 'Refund request',
    status: 'Pending',
    priority: 'High',
    category: 'Billing',
    created: new Date('2024-01-14T11:30:00'),
    lastUpdate: new Date('2024-01-14T15:20:00'),
    agent: 'David Miller',
  },
  {
    id: 'TKT-005',
    user: 'Chris Lee',
    email: 'chris@example.com',
    subject: 'Game disconnection problem',
    status: 'Open',
    priority: 'Medium',
    category: 'Technical',
    created: new Date('2024-01-14T08:45:00'),
    lastUpdate: new Date('2024-01-14T12:30:00'),
    agent: 'Alex Thompson',
  },
]

const supportStats = [
  { title: 'Total Tickets', value: '1,234', change: '+12', icon: MessageSquare },
  { title: 'Open Tickets', value: '45', change: '+5', icon: AlertTriangle },
  { title: 'Resolved Today', value: '23', change: '+8', icon: CheckCircle },
  { title: 'Avg Response Time', value: '2h 15m', change: '-12m', icon: Clock },
]

export default function SupportPage() {
  return (
    <DashboardLayout title="Support Tickets">
      <div className="space-y-6">
        {/* Support Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {supportStats.map((stat, index) => (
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
                  {stat.change} from yesterday
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Support Ticket Management */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Support Tickets</CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tickets..."
                    className="w-64 rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Ticket
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Last Update</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {supportTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-purple-600">{ticket.id}</div>
                        <div className="text-sm text-gray-500">{ticket.category}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{ticket.user}</div>
                        <div className="text-sm text-gray-500">{ticket.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs truncate" title={ticket.subject}>
                        {ticket.subject}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          ticket.priority === 'High'
                            ? 'bg-red-100 text-red-800'
                            : ticket.priority === 'Medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          ticket.status === 'Open'
                            ? 'bg-blue-100 text-blue-800'
                            : ticket.status === 'In Progress'
                            ? 'bg-yellow-100 text-yellow-800'
                            : ticket.status === 'Resolved'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{ticket.agent}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDateTime(ticket.lastUpdate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                        <Button variant="ghost" size="sm">
                          Reply
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <MessageSquare className="mr-2 h-4 w-4" />
                Send Bulk Update
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <CheckCircle className="mr-2 h-4 w-4" />
                Close Resolved Tickets
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Escalate Priority Tickets
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Clock className="mr-2 h-4 w-4" />
                Generate Response Report
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Response Templates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-sm text-gray-900">Payment Issue Resolution</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Thank you for contacting us about your payment issue...
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-sm text-gray-900">Technical Support</h4>
                <p className="text-sm text-gray-600 mt-1">
                  We understand you&apos;re experiencing technical difficulties...
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-sm text-gray-900">Account Verification</h4>
                <p className="text-sm text-gray-600 mt-1">
                  To complete your account verification process...
                </p>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Manage Templates
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}