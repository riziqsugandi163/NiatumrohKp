import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock,
  DollarSign,
  User,
  Calendar,
  ChevronDown,
  MoreHorizontal
} from "lucide-react"
import { useState } from "react"

export const AdminTabungan = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("semua")
  
  // Data tabungan
  const tabunganData = [
    {
      id: 1,
      name: "Ahmad Subarjo",
      nik: "3201234567890001",
      target: 35000000,
      saldo: 18500000,
      progress: 53,
      status: "Berjalan",
      lastPayment: "10 Jan 2026",
      nextPayment: "10 Feb 2026"
    },
    {
      id: 2,
      name: "Siti Fatimah",
      nik: "3201234567890002",
      target: 30000000,
      saldo: 22000000,
      progress: 73,
      status: "Berjalan",
      lastPayment: "5 Jan 2026",
      nextPayment: "5 Feb 2026"
    },
    {
      id: 3,
      name: "Budi Santoso",
      nik: "3201234567890003",
      target: 42000000,
      saldo: 10000000,
      progress: 24,
      status: "Berjalan",
      lastPayment: "15 Jan 2026",
      nextPayment: "15 Feb 2026"
    },
    {
      id: 4,
      name: "Rina Wulandari",
      nik: "3201234567890004",
      target: 35000000,
      saldo: 35000000,
      progress: 100,
      status: "Lunas",
      lastPayment: "20 Jan 2026",
      nextPayment: "-"
    },
    {
      id: 5,
      name: "Dedi Kurniawan",
      nik: "3201234567890005",
      target: 30000000,
      saldo: 15000000,
      progress: 50,
      status: "Tertunggak",
      lastPayment: "5 Des 2025",
      nextPayment: "5 Jan 2026"
    },
  ]

  // Data pembayaran pending
  const pendingPayments = [
    {
      id: 1,
      name: "Dedi Kurniawan",
      amount: 2500000,
      date: "10 Feb 2026",
      method: "Transfer BCA",
      receipt: "bukti_bca.jpg"
    },
    {
      id: 2,
      name: "Rudi Hartono",
      amount: 1800000,
      date: "9 Feb 2026",
      method: "Transfer BRI",
      receipt: "bukti_bri.jpg"
    },
    {
      id: 3,
      name: "Maya Sari",
      amount: 3200000,
      date: "8 Feb 2026",
      method: "Transfer Mandiri",
      receipt: "bukti_mandiri.jpg"
    },
  ]

  // Filter data
  const filteredTabungan = tabunganData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.nik.includes(searchTerm)
    
    if (statusFilter === "semua") return matchesSearch
    if (statusFilter === "berjalan") return matchesSearch && item.status === "Berjalan"
    if (statusFilter === "lunas") return matchesSearch && item.status === "Lunas"
    if (statusFilter === "tertunggak") return matchesSearch && item.status === "Tertunggak"
    
    return matchesSearch
  })

  // Status badge
  const getStatusBadge = (status) => {
    switch(status) {
      case "Berjalan": return <Badge className="bg-blue-100 text-blue-800">Berjalan</Badge>
      case "Lunas": return <Badge className="bg-green-100 text-green-800">Lunas</Badge>
      case "Tertunggak": return <Badge className="bg-red-100 text-red-800">Tertunggak</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  // Progress bar component
  const ProgressBar = ({ progress }) => (
    <div className="flex items-center gap-2">
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="h-2 rounded-full bg-primary"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <span className="text-sm font-medium whitespace-nowrap">{progress}%</span>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 mt-12 px-4">
      <div className="container mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Manajemen Tabungan
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Kelola tabungan umroh semua jamaah
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Laporan
            </Button>
            <Button>
              <DollarSign className="h-4 w-4 mr-2" />
              Tambah Setoran
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Tabungan Aktif</p>
                  <p className="text-2xl font-bold mt-2">Rp 4.2M</p>
                  <p className="text-sm text-green-600 mt-1">+8% dari bulan lalu</p>
                </div>
                <div className="bg-blue-500 p-3 rounded-lg">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Jamaah Berjalan</p>
                  <p className="text-2xl font-bold mt-2">128</p>
                  <p className="text-sm text-gray-600 mt-1">Dari 156 total</p>
                </div>
                <div className="bg-green-500 p-3 rounded-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pembayaran Pending</p>
                  <p className="text-2xl font-bold mt-2">3</p>
                  <p className="text-sm text-yellow-600 mt-1">Perlu verifikasi</p>
                </div>
                <div className="bg-yellow-500 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Rata-rata Progress</p>
                  <p className="text-2xl font-bold mt-2">64%</p>
                  <p className="text-sm text-gray-600 mt-1">Dari target</p>
                </div>
                <div className="bg-purple-500 p-3 rounded-lg">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tabungan List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle>Data Tabungan Jamaah</CardTitle>
                    <CardDescription>
                      Daftar lengkap tabungan umroh
                    </CardDescription>
                  </div>
                  
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Cari jamaah..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-48"
                      />
                    </div>
                    
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                      <ChevronDown className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Status Filter */}
                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                  <Button
                    variant={statusFilter === "semua" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStatusFilter("semua")}
                  >
                    Semua
                  </Button>
                  <Button
                    variant={statusFilter === "berjalan" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStatusFilter("berjalan")}
                  >
                    Berjalan
                  </Button>
                  <Button
                    variant={statusFilter === "lunas" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStatusFilter("lunas")}
                  >
                    Lunas
                  </Button>
                  <Button
                    variant={statusFilter === "tertunggak" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStatusFilter("tertunggak")}
                  >
                    Tertunggak
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nama Jamaah</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead>Saldo</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTabungan.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-gray-600">{item.nik}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="font-medium">Rp{item.target.toLocaleString("id-ID")}</p>
                          </TableCell>
                          <TableCell>
                            <p className="font-medium text-primary">Rp{item.saldo.toLocaleString("id-ID")}</p>
                          </TableCell>
                          <TableCell>
                            <ProgressBar progress={item.progress} />
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(item.status)}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <DollarSign className="h-4 w-4" />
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
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Pending Actions */}
          <div className="space-y-6">
            {/* Pending Payments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  Pembayaran Pending
                </CardTitle>
                <CardDescription>
                  Verifikasi pembayaran yang masuk
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingPayments.map((payment) => (
                    <div key={payment.id} className="p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium">{payment.name}</p>
                          <p className="text-sm text-gray-600">{payment.method}</p>
                        </div>
                        <p className="text-lg font-bold text-primary">Rp{payment.amount.toLocaleString("id-ID")}</p>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                        <span>Tanggal: {payment.date}</span>
                        <Button variant="link" size="sm" className="h-auto p-0">
                          Lihat Bukti
                        </Button>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Terima
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <XCircle className="h-4 w-4 mr-2" />
                          Tolak
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistik Tabungan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Distribusi Status</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Berjalan</span>
                        <span className="text-sm font-medium">128 jamaah</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm">Lunas</span>
                        <span className="text-sm font-medium">18 jamaah</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '12%' }}></div>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm">Tertunggak</span>
                        <span className="text-sm font-medium">10 jamaah</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '6%' }}></div>
                      </div>
                    </div>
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
