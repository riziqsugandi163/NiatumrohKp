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
  Edit, 
  UserPlus,
  User,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  MoreHorizontal,
  CheckCircle,
  XCircle
} from "lucide-react"
import { useState } from "react"

export const AdminJamaah = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("semua")
  
  // Data jamaah
  const jamaahData = [
    {
      id: 1,
      name: "Ahmad Subarjo",
      nik: "3201234567890001",
      email: "ahmad@email.com",
      phone: "081234567890",
      address: "Jakarta",
      registrationDate: "15 Jan 2025",
      package: "Umroh Plus Turki",
      tabungan: 18500000,
      target: 35000000,
      status: "Aktif",
      documents: "3/5"
    },
    {
      id: 2,
      name: "Siti Fatimah",
      nik: "3201234567890002",
      email: "siti@email.com",
      phone: "081234567891",
      address: "Bandung",
      registrationDate: "20 Jan 2025",
      package: "Umroh Reguler",
      tabungan: 22000000,
      target: 30000000,
      status: "Aktif",
      documents: "4/5"
    },
    {
      id: 3,
      name: "Budi Santoso",
      nik: "3201234567890003",
      email: "budi@email.com",
      phone: "081234567892",
      address: "Surabaya",
      registrationDate: "5 Feb 2025",
      package: "Umroh Ramadhan",
      tabungan: 10000000,
      target: 42000000,
      status: "Menunggu",
      documents: "2/5"
    },
    {
      id: 4,
      name: "Rina Wulandari",
      nik: "3201234567890004",
      email: "rina@email.com",
      phone: "081234567893",
      address: "Medan",
      registrationDate: "10 Feb 2025",
      package: "Umroh Plus Turki",
      tabungan: 35000000,
      target: 35000000,
      status: "Lunas",
      documents: "5/5"
    },
    {
      id: 5,
      name: "Dedi Kurniawan",
      nik: "3201234567890005",
      email: "dedi@email.com",
      phone: "081234567894",
      address: "Yogyakarta",
      registrationDate: "25 Feb 2025",
      package: "Umroh Reguler",
      tabungan: 15000000,
      target: 30000000,
      status: "Tertunggak",
      documents: "3/5"
    },
  ]

  // Filter data
  const filteredJamaah = jamaahData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.nik.includes(searchTerm) ||
                         item.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (statusFilter === "semua") return matchesSearch
    if (statusFilter === "aktif") return matchesSearch && item.status === "Aktif"
    if (statusFilter === "menunggu") return matchesSearch && item.status === "Menunggu"
    if (statusFilter === "lunas") return matchesSearch && item.status === "Lunas"
    if (statusFilter === "tertunggak") return matchesSearch && item.status === "Tertunggak"
    
    return matchesSearch
  })

  // Status badge
  const getStatusBadge = (status) => {
    switch(status) {
      case "Aktif": return <Badge className="bg-green-100 text-green-800">Aktif</Badge>
      case "Menunggu": return <Badge className="bg-yellow-100 text-yellow-800">Menunggu</Badge>
      case "Lunas": return <Badge className="bg-blue-100 text-blue-800">Lunas</Badge>
      case "Tertunggak": return <Badge className="bg-red-100 text-red-800">Tertunggak</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-12 px-4">
      <div className="container mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Manajemen Jamaah
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Kelola data dan informasi jamaah umroh
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Tambah Jamaah
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Jamaah</p>
                  <p className="text-2xl font-bold mt-2">156</p>
                  <p className="text-sm text-green-600 mt-1">+12% dari bulan lalu</p>
                </div>
                <div className="bg-blue-500 p-3 rounded-lg">
                  <User className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Aktif</p>
                  <p className="text-2xl font-bold mt-2">128</p>
                  <p className="text-sm text-gray-600 mt-1">82% dari total</p>
                </div>
                <div className="bg-green-500 p-3 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Menunggu</p>
                  <p className="text-2xl font-bold mt-2">18</p>
                  <p className="text-sm text-yellow-600 mt-1">Perlu tindakan</p>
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
                  <p className="text-sm font-medium text-gray-600">Tertunggak</p>
                  <p className="text-2xl font-bold mt-2">10</p>
                  <p className="text-sm text-red-600 mt-1">Perlu penagihan</p>
                </div>
                <div className="bg-red-500 p-3 rounded-lg">
                  <XCircle className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle>Data Jamaah</CardTitle>
                <CardDescription>
                  Daftar lengkap jamaah yang terdaftar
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
                variant={statusFilter === "aktif" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("aktif")}
              >
                Aktif
              </Button>
              <Button
                variant={statusFilter === "menunggu" ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter("menunggu")}
              >
                Menunggu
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
                    <TableHead>Kontak</TableHead>
                    <TableHead>Paket</TableHead>
                    <TableHead>Tabungan</TableHead>
                    <TableHead>Dokumen</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredJamaah.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <MapPin className="h-3 w-3 text-gray-500" />
                            <p className="text-sm text-gray-600">{item.address}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3 text-gray-500" />
                            <p className="text-sm">{item.phone}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3 text-gray-500" />
                            <p className="text-sm">{item.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{item.package}</p>
                        <p className="text-sm text-gray-600">{item.registrationDate}</p>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-primary">Rp{item.tabungan.toLocaleString("id-ID")}</p>
                          <p className="text-sm text-gray-600">Target: Rp{item.target.toLocaleString("id-ID")}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.documents}</Badge>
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
                            <Edit className="h-4 w-4" />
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

        {/* Additional Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Distribusi Jamaah per Paket</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { package: "Umroh Plus Turki", count: 45, percentage: 35 },
                  { package: "Umroh Reguler", count: 32, percentage: 25 },
                  { package: "Umroh Ramadhan", count: 28, percentage: 22 },
                  { package: "Umroh Plus Dubai", count: 18, percentage: 14 },
                  { package: "Lainnya", count: 5, percentage: 4 },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{item.package}</span>
                      <span className="text-sm text-gray-600">{item.count} jamaah</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pendaftaran per Bulan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { month: "Januari 2026", count: 25 },
                  { month: "Desember 2025", count: 22 },
                  { month: "November 2025", count: 18 },
                  { month: "Oktober 2025", count: 15 },
                  { month: "September 2025", count: 12 },
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span>{item.month}</span>
                    <Badge>{item.count} pendaftar</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
