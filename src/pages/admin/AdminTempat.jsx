import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2,
  Plus,
  MapPin,
  Hotel,
  Star,
  Building,
  Home,
  Plane,
  ChevronDown
} from "lucide-react"
import { useState } from "react"

export const AdminTempat = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("semua")
  
  // Data tempat/akomodasi
  const tempatData = [
    {
      id: 1,
      name: "Hotel Movenpick Makkah",
      type: "Hotel",
      location: "Makkah",
      rating: 4.8,
      rooms: 200,
      price: "Rp 3.5jt/malam",
      status: "Aktif",
      facilities: ["WiFi", "Restoran", "Spa", "Kolam Renang"]
    },
    {
      id: 2,
      name: "Hotel Hilton Madinah",
      type: "Hotel",
      location: "Madinah",
      rating: 4.7,
      rooms: 150,
      price: "Rp 3jt/malam",
      status: "Aktif",
      facilities: ["WiFi", "Parkir", "Sarapan", "Gym"]
    },
    {
      id: 3,
      name: "Bandara Soekarno-Hatta",
      type: "Bandara",
      location: "Jakarta",
      rating: 4.3,
      capacity: "500/hari",
      price: "-",
      status: "Aktif",
      facilities: ["Lounge", "ATM", "Food Court", "Worship Room"]
    },
    {
      id: 4,
      name: "Maktab 45 Aziziyah",
      type: "Pemondokan",
      location: "Makkah",
      rating: 4.2,
      capacity: "300 jamaah",
      price: "Rp 2jt/malam",
      status: "Aktif",
      facilities: ["Kamar Mandi Dalam", "AC", "Dapur", "Laundry"]
    },
    {
      id: 5,
      name: "Ritz Carlton Makkah",
      type: "Hotel",
      location: "Makkah",
      rating: 4.9,
      rooms: 180,
      price: "Rp 5jt/malam",
      status: "Coming Soon",
      facilities: ["5-Star", "Restoran", "Spa", "Business Center"]
    },
  ]

  // Filter data
  const filteredTempat = tempatData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (typeFilter === "semua") return matchesSearch
    return matchesSearch && item.type === typeFilter
  })

  // Icon berdasarkan tipe
  const getTypeIcon = (type) => {
    switch(type) {
      case "Hotel": return <Hotel className="h-4 w-4" />
      case "Bandara": return <Plane className="h-4 w-4" />
      case "Pemondokan": return <Home className="h-4 w-4" />
      default: return <Building className="h-4 w-4" />
    }
  }

  // Color badge berdasarkan tipe
  const getTypeBadge = (type) => {
    switch(type) {
      case "Hotel": return <Badge className="bg-blue-100 text-blue-800">{type}</Badge>
      case "Bandara": return <Badge className="bg-purple-100 text-purple-800">{type}</Badge>
      case "Pemondokan": return <Badge className="bg-green-100 text-green-800">{type}</Badge>
      default: return <Badge variant="outline">{type}</Badge>
    }
  }

  return (
    <div className="mt-12 px-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Manajemen Tempat & Akomodasi
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Kelola hotel, bandara, dan fasilitas jamaah
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Tambah Tempat
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Tempat</p>
                <p className="text-2xl font-bold mt-2">24</p>
                <p className="text-sm text-green-600 mt-1">+3 baru</p>
              </div>
              <div className="bg-blue-500 p-3 rounded-lg">
                <MapPin className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Hotel</p>
                <p className="text-2xl font-bold mt-2">15</p>
                <p className="text-sm text-gray-600 mt-1">Aktif</p>
              </div>
              <div className="bg-green-500 p-3 rounded-lg">
                <Hotel className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rata-rata Rating</p>
                <p className="text-2xl font-bold mt-2">4.6</p>
                <p className="text-sm text-gray-600 mt-1">Dari semua tempat</p>
              </div>
              <div className="bg-yellow-500 p-3 rounded-lg">
                <Star className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Kamar Tersedia</p>
                <p className="text-2xl font-bold mt-2">420</p>
                <p className="text-sm text-gray-600 mt-1">Total kapasitas</p>
              </div>
              <div className="bg-purple-500 p-3 rounded-lg">
                <Building className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Daftar Tempat */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle>Daftar Tempat & Akomodasi</CardTitle>
                  <CardDescription>
                    Hotel, bandara, dan fasilitas pendukung
                  </CardDescription>
                </div>
                
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Cari tempat..."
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

              {/* Type Filter */}
              <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                <Button
                  variant={typeFilter === "semua" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTypeFilter("semua")}
                >
                  Semua
                </Button>
                <Button
                  variant={typeFilter === "Hotel" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTypeFilter("Hotel")}
                >
                  Hotel
                </Button>
                <Button
                  variant={typeFilter === "Bandara" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTypeFilter("Bandara")}
                >
                  Bandara
                </Button>
                <Button
                  variant={typeFilter === "Pemondokan" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTypeFilter("Pemondokan")}
                >
                  Pemondokan
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {filteredTempat.map((tempat) => (
                  <div key={tempat.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          {getTypeIcon(tempat.type)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{tempat.name}</h3>
                            {getTypeBadge(tempat.type)}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="h-4 w-4" />
                            <span>{tempat.location}</span>
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="font-medium">{tempat.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-sm font-medium mb-1">Kapasitas</p>
                        <p className="text-lg font-semibold">
                          {tempat.type === "Hotel" ? `${tempat.rooms} kamar` : tempat.capacity}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium mb-1">Harga</p>
                        <p className="text-lg font-semibold text-primary">{tempat.price}</p>
                      </div>
                      
                      <div>
                        <p className="text-sm font-medium mb-1">Status</p>
                        <Badge className="bg-green-100 text-green-800">{tempat.status}</Badge>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Fasilitas:</p>
                      <div className="flex flex-wrap gap-2">
                        {tempat.facilities.map((facility, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {facility}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Quick Info & Actions */}
        <div className="space-y-6">
          {/* Add New Place */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Tambah Tempat Baru
              </CardTitle>
              <CardDescription>
                Tambah hotel, bandara, atau fasilitas baru
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button className="w-full" variant="outline">
                  <Hotel className="h-4 w-4 mr-2" />
                  Tambah Hotel
                </Button>
                
                <Button className="w-full" variant="outline">
                  <Plane className="h-4 w-4 mr-2" />
                  Tambah Bandara
                </Button>
                
                <Button className="w-full" variant="outline">
                  <Home className="h-4 w-4 mr-2" />
                  Tambah Pemondokan
                </Button>
                
                <Button className="w-full" variant="outline">
                  <Building className="h-4 w-4 mr-2" />
                  Tambah Fasilitas Lain
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Location Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Distribusi Lokasi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Makkah</span>
                    <span className="text-sm font-medium">12 tempat</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Madinah</span>
                    <span className="text-sm font-medium">8 tempat</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Jakarta</span>
                    <span className="text-sm font-medium">4 tempat</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-2 border rounded">
                  <p className="text-sm font-medium">Hotel Hilton Madinah diperbarui</p>
                  <p className="text-xs text-gray-500">2 jam lalu</p>
                </div>
                
                <div className="p-2 border rounded">
                  <p className="text-sm font-medium">Bandara baru ditambahkan</p>
                  <p className="text-xs text-gray-500">1 hari lalu</p>
                </div>
                
                <div className="p-2 border rounded">
                  <p className="text-sm font-medium">Review Maktab 45</p>
                  <p className="text-xs text-gray-500">3 hari lalu</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
