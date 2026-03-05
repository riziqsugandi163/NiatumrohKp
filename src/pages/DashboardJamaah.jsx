import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  User, 
  Wallet, 
  Calendar, 
  Plane, 
  MapPin, 
  FileText, 
  MessageCircle,
  Bell,
  Settings,
  ChevronRight,
  CheckCircle,
  Clock,
  DollarSign,
  Heart,
  Shield,
  Star,
  Hotel as HotelIcon,
  Users as UsersIcon,
  Gift,
  Clock3,
  Search,
} from "lucide-react"
import { useState } from "react"

export const DashboardJamaah = () => {
  const [activeSection, setActiveSection] = useState("overview")
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  
  // Data Jamaah
  const jamaahData = {
    name: "Ahmad Subarjo",
    nik: "3201234567890001",
    email: "ahmad@email.com",
    phone: "081234567890",
    address: "Jl. Merdeka No. 123, Jakarta",
    joinDate: "15 Januari 2025",
    profileImage: "/avatar-placeholder.jpg"
  }
  
  // Data Tabungan
  const tabunganData = {
    saldo: 18500000,
    target: 35000000,
    progress: Math.round((18500000 / 35000000) * 100),
    status: "Dalam Proses",
    nextPayment: "10 Februari 2026",
    paymentAmount: 1000000
  }
  
  // Data Perjalanan
  const travelData = {
    package: "Umroh Plus Turki",
    departureDate: "15 Maret 2026",
    returnDate: "27 Maret 2026",
    duration: "12 Hari",
    status: "Terjadwal",
    flight: "Saudi Airlines SV 801",
    hotelMakkah: "Hotel Movenpick Makkah",
    hotelMadinah: "Hotel Hilton Madinah"
  }
  
  // Paket Travel
  const travelPackages = [
    { 
      id: 1, 
      name: "Umroh Plus Turki", 
      duration: "12 Hari", 
      price: 35000000, 
      seats: 45, 
      available: 12,
      date: "15 Maret 2026",
      rating: 4.8,
      features: ["Hotel 5* Makkah", "Qashr Al Haram View", "City Tour Istanbul", "Bimbingan Manasik", "Dokter Pendamping"],
      highlights: ["Plus Turki", "Hotel Premium", "Tour Istanbul"],
      bestFor: "Keluarga & Wisata"
    },
    { 
      id: 2, 
      name: "Umroh Reguler", 
      duration: "9 Hari", 
      price: 30000000, 
      seats: 40, 
      available: 5,
      date: "10 April 2026",
      rating: 4.5,
      features: ["Hotel 4* Makkah", "Dekat Masjidil Haram", "Manasik Lengkap", "Dokter Pendamping", "Transportasi Premium"],
      highlights: ["Ekonomis", "Fasilitas Lengkap", "Waktu Fleksibel"],
      bestFor: "Pertama Kali Umroh"
    },
    { 
      id: 3, 
      name: "Umroh Ramadhan", 
      duration: "14 Hari", 
      price: 42000000, 
      seats: 50, 
      available: 25,
      date: "20 Ramadhan 1447H",
      rating: 4.9,
      features: ["Hotel 5* Premium", "I'tikaf di Masjid", "Buka Puasa Jamaah", "Hadiah Khusus", "Kajian Rutin"],
      highlights: ["Ramadhan", "I'tikaf", "Kajian Khusus"],
      bestFor: "Spiritualitas Tinggi"
    },
    { 
      id: 4, 
      name: "Umroh Plus Dubai", 
      duration: "11 Hari", 
      price: 38000000, 
      seats: 35, 
      available: 15,
      date: "5 Mei 2026",
      rating: 4.7,
      features: ["Hotel 5* Dubai", "Burj Khalifa Tour", "Desert Safari", "Shopping Tour", "Spa Premium"],
      highlights: ["Plus Dubai", "Modern City", "Luxury Experience"],
      bestFor: "Pengalaman Mewah"
    },
  ]
  
  // Dokumen
  const documents = [
    { id: 1, name: "Paspor", status: "Lengkap", expiry: "2028-12-31" },
    { id: 2, name: "KTP", status: "Lengkap", expiry: "Permanen" },
    { id: 3, name: "KK", status: "Lengkap", expiry: "Permanen" },
    { id: 4, name: "Foto 4x6", status: "Lengkap", expiry: "-" },
    { id: 5, name: "Sertifikat Vaksin", status: "Perlu Upload", expiry: "2026-06-30" },
  ]
  
  // Aktivitas
  const activities = [
    { id: 1, title: "Pembayaran DP Disetujui", date: "15 Jan 2025", time: "14:30" },
    { id: 2, title: "Pendaftaran Berhasil", date: "15 Jan 2025", time: "10:15" },
    { id: 3, title: "Setoran Cicilan", date: "10 Feb 2025", time: "09:00" },
    { id: 4, title: "Verifikasi Dokumen", date: "5 Mar 2025", time: "16:45" },
    { id: 5, title: "Manasik Gelombang 1", date: "20 Mar 2025", time: "08:00" },
  ]

  // Navigation Tabs
  const navigationTabs = [
    { id: "overview", label: "Overview", icon: <User className="h-4 w-4 mr-2" /> },
    { id: "paket", label: "Pilih Paket", icon: <Plane className="h-4 w-4 mr-2" /> },
    { id: "tabungan", label: "Tabungan", icon: <Wallet className="h-4 w-4 mr-2" /> },
    { id: "perjalanan", label: "Perjalanan", icon: <MapPin className="h-4 w-4 mr-2" /> },
    { id: "dokumen", label: "Dokumen", icon: <FileText className="h-4 w-4 mr-2" /> },
    { id: "konsultasi", label: "Konsultasi", icon: <MessageCircle className="h-4 w-4 mr-2" /> },
  ]

  // Fungsi untuk mendapatkan badge berdasarkan status
  const getStatusBadge = (status) => {
    switch(status) {
      case "Lengkap": return <Badge className="bg-green-100 text-green-800">Lengkap</Badge>
      case "Perlu Upload": return <Badge className="bg-red-100 text-red-800">Perlu Upload</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  // Komponen untuk section pilih paket
  const PackageSelectionSection = () => {
    // Filter paket berdasarkan pencarian
    const filteredPackages = travelPackages.filter(pkg => 
      pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.bestFor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.highlights.some(h => h.toLowerCase().includes(searchTerm.toLowerCase()))
    )

    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Pilih Paket Umroh Anda</h2>
          <p className="text-gray-600 mt-2">
            Temukan paket yang sesuai dengan kebutuhan dan budget Anda
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Cari paket umroh..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Package Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <Badge className="cursor-pointer hover:bg-primary hover:text-white" onClick={() => setSearchTerm("")}>
            Semua Paket
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white" onClick={() => setSearchTerm("Turki")}>
            Plus Turki
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white" onClick={() => setSearchTerm("Reguler")}>
            Reguler
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white" onClick={() => setSearchTerm("Ramadhan")}>
            Ramadhan
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-white" onClick={() => setSearchTerm("Dubai")}>
            Plus Dubai
          </Badge>
        </div>

        {/* Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPackages.map((pkg) => (
            <Card 
              key={pkg.id} 
              className={`hover:shadow-xl transition-all duration-300 ${
                selectedPackage === pkg.id ? 'ring-2 ring-primary border-primary' : ''
              }`}
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{pkg.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Clock3 className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{pkg.duration}</span>
                      <Star className="h-4 w-4 text-yellow-500 fill-current ml-2" />
                      <span className="text-sm text-gray-600">{pkg.rating}</span>
                    </div>
                  </div>
                  {pkg.available < 10 && (
                    <Badge className="bg-red-100 text-red-800">
                      Hampir Habis!
                    </Badge>
                  )}
                </div>
                
                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {pkg.highlights.map((highlight, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Price */}
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <p className="text-3xl font-bold text-primary">
                    Rp{pkg.price.toLocaleString("id-ID")}
                  </p>
                  <p className="text-sm text-gray-600">Per orang • Cicilan tersedia</p>
                </div>
                
                {/* Features */}
                <div>
                  <p className="font-medium mb-2 flex items-center gap-2">
                    <Gift className="h-4 w-4" />
                    Fasilitas Utama:
                  </p>
                  <ul className="space-y-1 text-sm">
                    {pkg.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                    {pkg.features.length > 4 && (
                      <li className="text-primary text-sm font-medium cursor-pointer hover:underline">
                        +{pkg.features.length - 4} fasilitas lainnya
                      </li>
                    )}
                  </ul>
                </div>
                
                {/* Package Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="font-medium">Keberangkatan</p>
                      <p className="text-gray-600">{pkg.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="font-medium">Kuota Tersedia</p>
                      <p className="text-gray-600">{pkg.available}/{pkg.seats}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <HotelIcon className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="font-medium">Hotel</p>
                      <p className="text-gray-600">Bintang 5</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Plane className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="font-medium">Maskapai</p>
                      <p className="text-gray-600">Saudi Airlines</p>
                    </div>
                  </div>
                </div>
                
                {/* Best For */}
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium">Cocok untuk:</p>
                  <p className="text-sm text-gray-700">{pkg.bestFor}</p>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Kuota Terisi</span>
                    <span>{Math.round(((pkg.seats - pkg.available) / pkg.seats) * 100)}%</span>
                  </div>
                  <Progress value={((pkg.seats - pkg.available) / pkg.seats) * 100} />
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button 
                    variant={selectedPackage === pkg.id ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    {selectedPackage === pkg.id ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Terpilih
                      </>
                    ) : (
                      "Pilih Paket"
                    )}
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Detail
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredPackages.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Paket tidak ditemukan</h3>
              <p className="text-gray-600 mb-6">Coba kata kunci pencarian yang berbeda</p>
              <Button onClick={() => setSearchTerm("")}>
                Lihat Semua Paket
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Comparison & CTA */}
        {selectedPackage && (
          <div className="mt-8 p-6 bg-linear-to-r from-primary to-primary/90 text-white rounded-xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold">Paket Terpilih</h3>
                <p className="text-white/90 mt-2">
                  Anda memilih: <span className="font-semibold">
                    {travelPackages.find(p => p.id === selectedPackage)?.name}
                  </span>
                </p>
                <p className="text-sm mt-2">
                  Lanjutkan proses pendaftaran untuk mengamankan tempat Anda
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="secondary" size="lg" onClick={() => setSelectedPackage(null)}>
                  Batalkan Pilihan
                </Button>
                <Button variant="default" size="lg" className="bg-white text-primary hover:bg-white/90">
                  Daftar Sekarang
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Pertanyaan Umum</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  q: "Bagaimana cara memilih paket yang tepat?",
                  a: "Pertimbangkan budget, durasi perjalanan, dan fasilitas yang diinginkan. Paket Reguler cocok untuk pertama kali, sedangkan paket Plus cocok untuk yang ingin menggabungkan ibadah dan wisata."
                },
                {
                  q: "Apakah bisa dicicil?",
                  a: "Ya, semua paket bisa dicicil dengan program Taburoh. DP minimal 30% dan cicilan fleksibel hingga 24 bulan."
                },
                {
                  q: "Kapan harus mendaftar?",
                  a: "Disarankan mendaftar minimal 6 bulan sebelum keberangkatan untuk persiapan dokumen dan visa."
                },
                {
                  q: "Apa saja yang termasuk dalam paket?",
                  a: "Semua paket termasuk tiket pesawat, hotel, transportasi, visa, makan, bimbingan manasik, dan asuransi."
                }
              ].map((faq, idx) => (
                <div key={idx} className="p-4 border rounded-lg hover:bg-gray-50">
                  <h4 className="font-semibold mb-2">Q: {faq.q}</h4>
                  <p className="text-gray-600 text-sm">A: {faq.a}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Komponen untuk section konsultasi
  const ConsultationSection = () => (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Konsultasi & Bantuan</CardTitle>
          <CardDescription>
            Hubungi kami untuk pertanyaan seputar perjalanan umroh
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <div className="p-3 bg-blue-100 text-blue-700 rounded-lg inline-block">
                      <MessageCircle className="h-8 w-8" />
                    </div>
                    <h4 className="font-semibold">Chat Langsung</h4>
                    <p className="text-sm text-gray-600">Customer Service 24/7</p>
                    <Button size="sm" className="w-full">
                      Mulai Chat
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <div className="p-3 bg-green-100 text-green-700 rounded-lg inline-block">
                      <Phone className="h-8 w-8" />
                    </div>
                    <h4 className="font-semibold">Telepon</h4>
                    <p className="text-sm text-gray-600">0878-7479-0441</p>
                    <Button size="sm" variant="outline" className="w-full">
                      Hubungi
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <div className="p-3 bg-purple-100 text-purple-700 rounded-lg inline-block">
                      <User className="h-8 w-8" />
                    </div>
                    <h4 className="font-semibold">Pembimbing</h4>
                    <p className="text-sm text-gray-600">Ustadz Ahmad</p>
                    <Button size="sm" variant="outline" className="w-full">
                      Konsultasi
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-3">Pertanyaan Umum</h4>
              <div className="space-y-3">
                {[
                  "Bagaimana cara menambah setoran tabungan?",
                  "Apa saja dokumen yang diperlukan?",
                  "Kapan jadwal manasik?",
                  "Bagaimana prosedur pembatalan?",
                  "Apa saja yang harus dipersiapkan sebelum keberangkatan?"
                ].map((question, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                    <span className="text-sm">{question}</span>
                    <Button variant="ghost" size="sm">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  )

  // Komponen Phone untuk konsultasi
  const Phone = (props) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="h-8 w-8"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )

  return (
    <div className="min-h-screen bg-gray-50 mt-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto py-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Dashboard Jamaah
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Selamat datang, {jamaahData.name}!
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Notifikasi
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 border-b mb-8 overflow-x-auto">
          {navigationTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-none border-b-2 transition-colors ${
                activeSection === tab.id 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className={`grid gap-8 ${activeSection === "paket" ? "" : "lg:grid-cols-3"}`}>
          
          {/* Left Column - Profile & Quick Actions (hidden saat di section paket) */}
          {activeSection !== "paket" && (
            <div className="lg:col-span-1 space-y-6">
              {/* Profile Card */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={jamaahData.profileImage} alt={jamaahData.name} />
                      <AvatarFallback className="text-2xl">
                        {jamaahData.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div>
                      <h3 className="text-xl font-semibold">{jamaahData.name}</h3>
                      <p className="text-sm text-gray-600">Jamaah Umroh</p>
                    </div>
                    
                    <div className="w-full space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">NIK</span>
                        <span className="text-sm font-medium">{jamaahData.nik}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Email</span>
                        <span className="text-sm font-medium">{jamaahData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Telepon</span>
                        <span className="text-sm font-medium">{jamaahData.phone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Bergabung</span>
                        <span className="text-sm font-medium">{jamaahData.joinDate}</span>
                      </div>
                    </div>
                    
                    <Button className="w-full">
                      <User className="h-4 w-4 mr-2" />
                      Edit Profil
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Important Info */}
              <Card className="bg-linear-to-r from-primary to-primary/80 text-white">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Shield className="h-6 w-6" />
                      <div>
                        <h4 className="font-semibold">Informasi Penting</h4>
                        <p className="text-sm opacity-90">Pastikan semua dokumen lengkap</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Heart className="h-6 w-6" />
                      <div>
                        <h4 className="font-semibold">Support 24/7</h4>
                        <p className="text-sm opacity-90">Kami siap membantu Anda</p>
                      </div>
                    </div>
                    
                    <Button variant="secondary" className="w-full">
                      Butuh Bantuan?
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Right Column - Main Dashboard */}
          <div className={activeSection === "paket" ? "col-span-full" : "lg:col-span-2 space-y-6"}>
            
            {/* Pilih Paket Section */}
            {activeSection === "paket" && <PackageSelectionSection />}

            {/* Overview Section */}
            {activeSection === "overview" && (
              <>
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-sm">Status Tabungan</CardTitle>
                      <Wallet className="h-5 w-5 text-primary" />
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold text-primary">
                        Rp{tabunganData.saldo.toLocaleString("id-ID")}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-sm text-gray-600">Progress: {tabunganData.progress}%</p>
                        <Badge className="bg-yellow-100 text-yellow-800">
                          {tabunganData.status}
                        </Badge>
                      </div>
                      <Progress value={tabunganData.progress} className="mt-3" />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-sm">Perjalanan</CardTitle>
                      <Plane className="h-5 w-5 text-primary" />
                    </CardHeader>
                    <CardContent>
                      <p className="text-xl font-bold">{travelData.package}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        <p className="text-sm text-gray-600">{travelData.departureDate}</p>
                      </div>
                      <Badge className="mt-3 bg-green-100 text-green-800">
                        {travelData.status}
                      </Badge>
                    </CardContent>
                  </Card>
                </div>

                {/* Upcoming Schedule */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Jadwal Mendatang
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <DollarSign className="h-5 w-5 text-blue-700" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Pembayaran Cicilan</h4>
                            <p className="text-sm text-gray-600">Jatuh tempo: {tabunganData.nextPayment}</p>
                          </div>
                        </div>
                        <Button size="sm">
                          Bayar Sekarang
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <FileText className="h-5 w-5 text-green-700" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Upload Dokumen</h4>
                            <p className="text-sm text-gray-600">Sertifikat vaksin belum diupload</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          Upload
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-purple-100 rounded-lg">
                            <MessageCircle className="h-5 w-5 text-purple-700" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Sesi Manasik</h4>
                            <p className="text-sm text-gray-600">Gelombang 1: 20 Maret 2025</p>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          Detail
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activities */}
                <Card>
                  <CardHeader>
                    <CardTitle>Aktivitas Terkini</CardTitle>
                    <CardDescription>
                      Riwayat aktivitas Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {activities.map((activity) => (
                        <div key={activity.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                              <p className="font-medium">{activity.title}</p>
                              <p className="text-sm text-gray-600">
                                {activity.date} • {activity.time}
                              </p>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            Selesai
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Tabungan Section */}
            {activeSection === "tabungan" && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Ringkasan Tabungan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="text-center p-4 border rounded-lg">
                          <p className="text-2xl font-bold text-primary">
                            Rp{tabunganData.saldo.toLocaleString("id-ID")}
                          </p>
                          <p className="text-sm text-gray-600">Saldo Saat Ini</p>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                          <p className="text-2xl font-bold">
                            Rp{tabunganData.target.toLocaleString("id-ID")}
                          </p>
                          <p className="text-sm text-gray-600">Target Tabungan</p>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                          <p className="text-2xl font-bold">{tabunganData.progress}%</p>
                          <p className="text-sm text-gray-600">Progress</p>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium">Progress Tabungan</span>
                            <span className="text-sm text-gray-600">{tabunganData.progress}%</span>
                          </div>
                          <Progress value={tabunganData.progress} />
                        </div>
                        
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-yellow-800">Pembayaran Selanjutnya</h4>
                              <p className="text-sm text-yellow-700">
                                Rp{tabunganData.paymentAmount.toLocaleString("id-ID")} pada {tabunganData.nextPayment}
                              </p>
                            </div>
                            <Button variant="default" size="sm">
                              Bayar Sekarang
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Perjalanan Section */}
            {activeSection === "perjalanan" && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Detail Perjalanan</CardTitle>
                    <CardDescription>
                      Informasi lengkap paket umroh Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xl font-bold">{travelData.package}</h3>
                            <p className="text-sm text-gray-600">Paket Premium</p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            {travelData.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              Jadwal Perjalanan
                            </h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Keberangkatan:</span>
                                <span className="font-medium">{travelData.departureDate}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Kepulangan:</span>
                                <span className="font-medium">{travelData.returnDate}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Durasi:</span>
                                <span className="font-medium">{travelData.duration}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <Plane className="h-4 w-4" />
                              Penerbangan
                            </h4>
                            <p className="text-gray-700">{travelData.flight}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <HotelIcon className="h-4 w-4" />
                              Akomodasi
                            </h4>
                            <div className="space-y-3">
                              <div className="p-3 bg-gray-50 rounded-lg">
                                <p className="font-medium">Makkah</p>
                                <p className="text-sm text-gray-600">{travelData.hotelMakkah}</p>
                              </div>
                              <div className="p-3 bg-gray-50 rounded-lg">
                                <p className="font-medium">Madinah</p>
                                <p className="text-sm text-gray-600">{travelData.hotelMadinah}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              Lokasi Penting
                            </h4>
                            <Button variant="outline" size="sm">
                              Lihat Peta Perjalanan
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Dokumen Section */}
            {activeSection === "dokumen" && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Kelola Dokumen</CardTitle>
                    <CardDescription>
                      Pastikan semua dokumen Anda lengkap dan valid
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg">
                              <FileText className="h-5 w-5 text-gray-700" />
                            </div>
                            <div>
                              <h4 className="font-semibold">{doc.name}</h4>
                              <p className="text-sm text-gray-600">
                                Berlaku hingga: {doc.expiry}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            {getStatusBadge(doc.status)}
                            <Button variant="outline" size="sm">
                              {doc.status === "Lengkap" ? "Lihat" : "Upload"}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-blue-800">Tips Dokumen</h4>
                          <ul className="text-sm text-blue-700 space-y-1 mt-2">
                            <li>• Pastikan foto dokumen jelas dan terbaca</li>
                            <li>• Format file: JPG/PNG/PDF (max 2MB)</li>
                            <li>• Upload minimal 3 bulan sebelum keberangkatan</li>
                            <li>• Periksa masa berlaku paspor minimal 6 bulan</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Konsultasi Section */}
            {activeSection === "konsultasi" && <ConsultationSection />}
          </div>
        </div>
      </div>
    </div>
  )
}
