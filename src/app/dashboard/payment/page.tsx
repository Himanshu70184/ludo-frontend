import DashboardLayout from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import Button from '@/components/ui/Button'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { CreditCard, DollarSign, TrendingUp, AlertCircle, Search, Filter, Download, RefreshCw } from 'lucide-react'

// Mock payment data
const paymentStats = [
  { title: 'Total Revenue', value: '$45,678', change: '+12.5%', icon: DollarSign },
  { title: 'Pending Payments', value: '$2,340', change: '+5.2%', icon: AlertCircle },
  { title: 'Successful Transactions', value: '1,234', change: '+8.1%', icon: CreditCard },
  { title: 'Commission Earned', value: '$2,284', change: '+15.3%', icon: TrendingUp },
]

const recentTransactions = [
  {
    id: 'TXN-001',
    user: 'John Doe',
    type: 'Deposit',
    amount: 100,
    method: 'Credit Card',
    status: 'Completed',
    commission: 5,
    createdAt: new Date('2024-01-15T10:30:00'),
    transactionId: '4532***1234',
  },
  {
    id: 'TXN-002',
    user: 'Jane Smith',
    type: 'Withdrawal',
    amount: 250,
    method: 'Bank Transfer',
    status: 'Pending',
    commission: 12.5,
    createdAt: new Date('2024-01-15T09:45:00'),
    transactionId: '7891***5678',
  },
  {
    id: 'TXN-003',
    user: 'Mike Johnson',
    type: 'Deposit',
    amount: 50,
    method: 'PayPal',
    status: 'Completed',
    commission: 2.5,
    createdAt: new Date('2024-01-15T08:20:00'),
    transactionId: 'PP-***789',
  },
  {
    id: 'TXN-004',
    user: 'Sarah Wilson',
    type: 'Deposit',
    amount: 500,
    method: 'Credit Card',
    status: 'Failed',
    commission: 0,
    createdAt: new Date('2024-01-14T16:10:00'),
    transactionId: '9876***8765',
  },
  {
    id: 'TXN-005',
    user: 'Tom Brown',
    type: 'Withdrawal',
    amount: 150,
    method: 'Bank Transfer',
    status: 'Processing',
    commission: 7.5,
    createdAt: new Date('2024-01-14T14:30:00'),
    transactionId: '5432***9876',
  },
]

const paymentMethods = [
  { method: 'Credit Card', transactions: 456, volume: 45678, percentage: 68 },
  { method: 'Bank Transfer', transactions: 123, volume: 15234, percentage: 18 },
  { method: 'PayPal', transactions: 89, volume: 8901, percentage: 10 },
  { method: 'Crypto', transactions: 34, volume: 3456, percentage: 4 },
]

export default function PaymentPage() {
  return (
    <DashboardLayout title="Payment">
      <div className="space-y-6">
        {/* Payment Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {paymentStats.map((stat, index) => (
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
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payment Methods Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paymentMethods.map((method, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <CreditCard className="h-8 w-8 text-purple-600" />
                    <div>
                      <p className="font-medium">{method.method}</p>
                      <p className="text-sm text-gray-500">
                        {method.transactions} transactions
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(method.volume)}</p>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{ width: `${method.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500">{method.percentage}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Transactions</CardTitle>
              <div className="flex space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    className="w-64 rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Refresh
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-purple-600">{transaction.id}</div>
                        <div className="text-sm text-gray-500">{transaction.transactionId}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{transaction.user}</div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          transaction.type === 'Deposit'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {transaction.type}
                      </span>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {formatCurrency(transaction.amount)}
                    </TableCell>
                    <TableCell>{transaction.method}</TableCell>
                    <TableCell className="text-purple-600 font-medium">
                      {formatCurrency(transaction.commission)}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          transaction.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : transaction.status === 'Pending' || transaction.status === 'Processing'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      {formatDateTime(transaction.createdAt)}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                        {transaction.status === 'Pending' && (
                          <Button variant="ghost" size="sm">
                            Approve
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

        {/* Payment Analytics */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 rounded-lg">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-green-400 mx-auto mb-2" />
                  <p className="text-gray-500">Revenue Chart</p>
                  <p className="text-sm text-gray-400">Daily, Weekly, Monthly trends</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
                <div className="text-center">
                  <CreditCard className="h-12 w-12 text-purple-400 mx-auto mb-2" />
                  <p className="text-gray-500">Status Breakdown</p>
                  <p className="text-sm text-gray-400">Success vs Failed vs Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}