import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Wallet, 
  Plane, 
  Calendar,
  DollarSign,
  TrendingUp,
  FileCheck,
  AlertCircle,
  BarChart3,
  Clock,
  Download,
  MoreVertical
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export const AdminDashboard = () => {
  // Statistik data
  const stats = [
    { title: "Total Jamaah", value: "156", icon: Users, change: "+12%", color: "bg-blue-500" },
    { title: "Total Tabungan", value: "Rp 4.2M", icon: Wallet, change: "+8%", color: "bg-green-500" },
    { title: "Paket Aktif", value: "8", icon: Plane, change: "+2", color: "bg-purple-500" },
    { title: "Keberangkatan", value: "12", icon: Calendar, change: "Bulan Ini", color: "bg-orange-500" },
  ]

  // Data grafik pendapatan
  const revenueData = [
    { month: 'Jan', tabungan: 450, pembayaran: 320 },
    { month: 'Feb', tabungan: 520, pembayaran: 380 },
    { month: 'Mar', tabungan: 480, pembayaran: 410 },
    { month: 'Apr', tabungan: 620, pembayaran: 490 },
    { month: 'Mei', tabungan: 580, pembayaran: 520 },
    { month: 'Jun', tabungan: 710, pembayaran: 610 },
  ]

  // Data pendaftaran per paket
  const packageData = [
    { name: 'Umroh Plus Turki', pendaftar: 45, kuota: 60 },
    { name: 'Umroh Reguler', pendaftar: 32, kuota: 50 },
    { name: 'Umroh Ramadhan', pendaftar: 28, kuota: 40 },
    { name: 'Umroh Plus Dubai', pendaftar: 18, kuota: 30 },
  ]

  // Aktivitas terbaru
  const recentActivities = [
    { id: 1, user: "Ahmad Subarjo", action: "Melakukan setoran", amount: "Rp 1.000.000", time: "10 menit lalu", type: "payment" },
    { id: 2, user: "Siti Fatimah", action: "Mendaftar paket", package: "Umroh Reguler", time: "1 jam lalu", type: "registration" },
    { id: 3, user: "Admin Keuangan", action: "Memverifikasi pembayaran", user2: "Budi Santoso", time: "2 jam lalu", type: "verification" },
    { id: 4, user: "Rina Wulandari", action: "Upload dokumen", document: "Paspor", time: "3 jam lalu", type: "document" },
    { id: 5, user: "Admin Operasional", action: "Menambahkan paket baru", package: "Umroh Plus Istanbul", time: "5 jam lalu", type: "package" },
  ]

  // Status pembayaran pending
  const pendingPayments = [
    { id: 1, name: "Dedi Kurniawan", amount: "Rp 2.500.000", date: "10 Feb 2026", method: "Transfer BCA" },
    { id: 2, name: "Rudi Hartono", amount: "Rp 1.800.000", date: "9 Feb 2026", method: "Transfer BRI" },
    { id: 3, name: "Maya Sari", amount: "Rp 3.200.000", date: "8 Feb 2026", method: "Transfer Mandiri" },
  ]

  // Dokumen pending verifikasi
  const pendingDocuments = [
    { id: 1, name: "Ahmad Subarjo", document: "Sertifikat Vaksin", date: "2 hari lalu" },
    { id: 2, name: "Siti Fatimah", document: "Paspor", date: "1 hari lalu" },
    { id: 3, name: "Budi Santoso", document: "KTP", date: "3 hari lalu" },
  ]

  return (
    <div className="min-h-screen bg-gray-50 mt-12 px-4">
      <div className="container mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Dashboard Admin
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Selamat datang kembali.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Laporan
            </Button>
            <Button>
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold mt-2">{stat.value}</p>
                      <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Statistik Pendapatan</CardTitle>
              <CardDescription>
                Trend tabungan dan pembayaran 6 bulan terakhir
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="month" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      formatter={(value) => [`Rp ${value} juta`, 'Jumlah']}
                      labelFormatter={(label) => `Bulan ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="tabungan" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="Tabungan"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="pembayaran" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      name="Pembayaran"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Package Registration Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Pendaftaran per Paket</CardTitle>
              <CardDescription>
                Distribusi jamaah berdasarkan paket travel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={packageData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#6b7280" angle={-45} textAnchor="end" height={60} />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      formatter={(value, name) => {
                        if (name === 'pendaftar') return [value, 'Jumlah Pendaftar']
                        if (name === 'kuota') return [value, 'Total Kuota']
                        return value
                      }}
                    />
                    <Bar dataKey="pendaftar" fill="#3b82f6" name="Pendaftar" />
                    <Bar dataKey="kuota" fill="#d1d5db" name="Kuota Total" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Aktivitas Terbaru</CardTitle>
                <CardDescription>
                  Aktivitas terbaru dalam sistem
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${
                          activity.type === 'payment' ? 'bg-blue-100 text-blue-700' :
                          activity.type === 'registration' ? 'bg-green-100 text-green-700' :
                          activity.type === 'verification' ? 'bg-yellow-100 text-yellow-700' :
                          activity.type === 'document' ? 'bg-purple-100 text-purple-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {activity.type === 'payment' && <DollarSign className="h-4 w-4" />}
                          {activity.type === 'registration' && <Users className="h-4 w-4" />}
                          {activity.type === 'verification' && <FileCheck className="h-4 w-4" />}
                          {activity.type === 'document' && <FileCheck className="h-4 w-4" />}
                          {activity.type === 'package' && <Plane className="h-4 w-4" />}
                        </div>
                        <div>
                          <p className="font-medium">{activity.user}</p>
                          <p className="text-sm text-gray-600">
                            {activity.action}
                            {activity.amount && ` sebesar ${activity.amount}`}
                            {activity.package && ` ${activity.package}`}
                            {activity.user2 && ` untuk ${activity.user2}`}
                            {activity.document && ` ${activity.document}`}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            <Clock className="h-3 w-3 inline mr-1" />
                            {activity.time}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Alerts */}
          <div className="space-y-6">
            {/* Pending Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                  Aksi yang Menunggu
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Pending Payments */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Pembayaran Pending</h4>
                    <Badge className="bg-yellow-100 text-yellow-800">{pendingPayments.length}</Badge>
                  </div>
                  <div className="space-y-2">
                    {pendingPayments.map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                        <div>
                          <p className="text-sm font-medium">{payment.name}</p>
                          <p className="text-xs text-gray-600">{payment.amount}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          Verifikasi
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pending Documents */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Dokumen Pending</h4>
                    <Badge className="bg-blue-100 text-blue-800">{pendingDocuments.length}</Badge>
                  </div>
                  <div className="space-y-2">
                    {pendingDocuments.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                        <div>
                          <p className="text-sm font-medium">{doc.name}</p>
                          <p className="text-xs text-gray-600">{doc.document}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistik Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tabungan Bulan Ini</span>
                    <span className="font-semibold">Rp 620 juta</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Pendaftar Baru</span>
                    <span className="font-semibold">23 orang</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Keberangkatan Mendatang</span>
                    <span className="font-semibold">2 paket</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Rata-rata Setoran</span>
                    <span className="font-semibold">Rp 1.2 juta</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
