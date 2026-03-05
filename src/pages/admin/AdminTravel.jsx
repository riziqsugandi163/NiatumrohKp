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
  Trash2,
  Plus,
  Plane,
  Users,
  DollarSign,
  Star,
  Calendar,
  Hotel,
  ChevronDown
} from "lucide-react"
import { useState } from "react"

export const AdminTravel = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("semua")
  
  // Data paket travel
  const travelData = [
    {
      id: 1,
      name: "Umroh Plus Turki",
      duration: "12 Hari",
      price: 35000000,
      quota: 45,
      booked: 12,
      available: 33,
      date: "15 Maret 2026",
      status: "Aktif",
      rating: 4.8,
      hotel: "Movenpick 5*",
      airline: "Saudi Airlines"
    },
    {
      id: 2,
      name: "Umroh Reguler",
      duration: "9 Hari",
      price: 30000000,
      quota: 40,
      booked: 5,
      available: 35,
      date: "10 April 2026",
      status: "Aktif",
      rating: 4.5,
      hotel: "Dar Al Tawhid 4*",
      airline: "Garuda Indonesia"
    },
    {
      id: 3,
      name: "Umroh Ramadhan",
      duration: "14 Hari",
      price: 42000000,
      quota: 50,
      booked: 25,
      available: 25,
      date: "20 Ramadhan 1447H",
      status: "Aktif",
      rating: 4.9,
      hotel: "Pullman 5*",
      airline: "Saudi Airlines"
    },
    {
      id: 4,
      name: "Umroh Plus Dubai",
      duration: "11 Hari",
      price: 38000000,
      quota: 35,
      booked: 15,
      available: 20,
      date: "5 Mei 2026",
      status: "Coming Soon",
      rating: 4.7,
      hotel: "Burj Al Arab 5*",
      airline: "Emirates"
    },
    {
      id: 5,
      name: "Umroh Premium",
      duration: "10 Hari",
      price: 45000000,
      quota: 30,
      booked: 28,
      available: 2,
      date: "1 Juni 2026",
      status: "Hampir Penuh",
      rating: 4.6,
      hotel: "Ritz Carlton 5*",
      airline: "Qatar Airways"
    },
  ]

  // Filter data
  const filteredTravel = travelData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.hotel.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (statusFilter === "semua") return matchesSearch
    if (statusFilter === "aktif") return matchesSearch && item.status === "Aktif"
    if (statusFilter === "hampir penuh") return matchesSearch && item.status === "Hampir Penuh"
    if (statusFilter === "coming soon") return matchesSearch && item.status === "Coming Soon"
    
    return matchesSearch
  })

  // Status badge
  const getStatusBadge = (status) => {
    switch(status) {
      case "Aktif": return <Badge className="bg-green-100 text-green-800">Aktif</Badge>
      case "Hampir Penuh": return <Badge className="bg-yellow-100 text-yellow-800">Hampir Penuh</Badge>
      case "Coming Soon": return <Badge className="bg-blue-100 text-blue-800">Coming Soon</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  // Progress bar component
  const QuotaBar = ({ booked, quota }) => {
    const percentage = (booked / quota) * 100
    return (
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span>Tersedia: {quota - booked}</span>
          <span>{Math.round(percentage)}% terisi</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${
              percentage < 50 ? 'bg-green-500' :
              percentage < 80 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-12 px-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Manajemen Travel
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Kelola paket travel umroh
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Tambah Paket
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Paket Aktif</p>
                <p className="text-2xl font-bold mt-2">8</p>
                <p className="text-sm text-green-600 mt-1">+2 paket baru</p>
              </div>
              <div className="bg-blue-500 p-3 rounded-lg">
                <Plane className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Jamaah Terdaftar</p>
                <p className="text-2xl font-bold mt-2">145</p>
                <p className="text-sm text-gray-600 mt-1">Dari semua paket</p>
              </div>
              <div className="bg-green-500 p-3 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rata-rata Harga</p>
                <p className="text-2xl font-bold mt-2">Rp 38Jt</p>
                <p className="text-sm text-gray-600 mt-1">Per paket</p>
              </div>
              <div className="bg-yellow-500 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rating Rata-rata</p>
                <p className="text-2xl font-bold mt-2">4.7</p>
                <p className="text-sm text-gray-600 mt-1">Dari 156 review</p>
              </div>
              <div className="bg-purple-500 p-3 rounded-lg">
                <Star className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Travel Packages Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Paket Travel</CardTitle>
              <CardDescription>
                Daftar paket umroh yang tersedia
              </CardDescription>
            </div>
            
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Cari paket..."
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
              variant={statusFilter === "hampir penuh" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("hampir penuh")}
            >
              Hampir Penuh
            </Button>
            <Button
              variant={statusFilter === "coming soon" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("coming soon")}
            >
              Coming Soon
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Paket</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Kuota</TableHead>
                  <TableHead>Keberangkatan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTravel.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar className="h-3 w-3 text-gray-500" />
                          <p className="text-sm text-gray-600">{item.duration}</p>
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <p className="text-sm text-gray-600">{item.rating}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="font-bold text-primary">Rp{item.price.toLocaleString("id-ID")}</p>
                    </TableCell>
                    <TableCell>
                      <QuotaBar booked={item.booked} quota={item.quota} />
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{item.date}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Hotel className="h-3 w-3 text-gray-500" />
                        <p className="text-sm text-gray-600">{item.hotel}</p>
                      </div>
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
                          <Trash2 className="h-4 w-4" />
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

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Statistik Paket</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2">Kuota Terpakai</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Terisi</span>
                    <span className="text-sm font-medium">85 jamaah</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm">Tersedia</span>
                    <span className="text-sm font-medium">40 jamaah</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '32%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Pendapatan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Total Pendapatan Potensial</p>
                  <p className="text-sm text-gray-600">Dari semua paket</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">Rp 5.4M</p>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Pendapatan Bulan Ini</p>
                    <p className="text-sm text-gray-600">Sudah terkonfirmasi</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">Rp 1.2M</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
