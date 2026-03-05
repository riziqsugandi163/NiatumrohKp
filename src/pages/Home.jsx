import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Shield, ArrowRight, BookOpen, Target, Award } from "lucide-react"

export const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 mt-24">
      <section className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20" />
        
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <Badge className="mb-4 sm:mb-6 text-accent border-0 hover:opacity-90 text-sm sm:text-base">
              Platform Resmi Niat Umroh
            </Badge>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-4 sm:mb-6 text-gray-900">
              Wujudkan Impian Umroh
              <span className="block mt-1 sm:mt-2 text-primary">
                Dengan Tabungan Terencana
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 lg:mb-10 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed text-gray-600 px-4">
              Mulai persiapan ibadah umroh Anda dengan sistem tabungan digital yang aman, transparan, dan terpercaya. 
              Raih kemudahan menabung untuk perjalanan spiritual Anda bersama Niat Umroh.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Button size="lg" className="gap-2 w-full sm:w-auto">
                Mulai Menabung Sekarang <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                Lihat Jadwal Keberangkatan
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto mt-12 sm:mt-16 px-4">
            <div className="text-center p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border bg-white border-gray-200">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 text-primary">Rp500rb</div>
              <p className="text-xs sm:text-sm text-gray-600">Setoran Minimal/Bulan</p>
            </div>
            <div className="text-center p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border bg-white border-gray-200">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 text-primary">12x</div>
              <p className="text-xs sm:text-sm text-gray-600">Keberangkatan/Tahun</p>
            </div>
            <div className="text-center p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border bg-white border-gray-200">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 text-primary">100%</div>
              <p className="text-xs sm:text-sm text-gray-600">Terjamin & Aman</p>
            </div>
            <div className="text-center p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border bg-white border-gray-200">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 text-primary">24/7</div>
              <p className="text-xs sm:text-sm text-gray-600">Monitoring Tabungan</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-gray-900">
              Kenapa Memilih Tabungan Umroh di Niat Umroh?
            </h2>
            <p className="text-sm sm:text-base lg:text-lg max-w-2xl mx-auto text-gray-600 px-4">
              Keunggulan yang membuat perjalanan spiritual Anda lebih terencana dan terjamin
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-0">
            <Card className="border hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardHeader>
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-3 sm:mb-4 bg-yellow-50">
                  <Shield className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-primary" />
                </div>
                <CardTitle className="text-base sm:text-lg">Legalitas Resmi</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Berizin Kementerian Agama & HIMPUH
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-gray-600">
                  Perusahaan terdaftar resmi dengan nomor izin 02022300346430001, memberikan jaminan keamanan untuk tabungan Anda.
                </p>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardHeader>
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-3 sm:mb-4 bg-yellow-50">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-primary" />
                </div>
                <CardTitle className="text-base sm:text-lg">Fleksibel & Terjangkau</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Mulai dari Rp500.000 per bulan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-gray-600">
                  Menabung sesuai kemampuan finansial Anda. Pilihan setoran fleksibel dari Rp500.000 hingga Rp2.000.000 per bulan.
                </p>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardHeader>
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-3 sm:mb-4 bg-yellow-50">
                  <Target className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-primary" />
                </div>
                <CardTitle className="text-base sm:text-lg">Monitoring Real-time</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Pantau saldo kapan saja
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-gray-600">
                  Akses dashboard pribadi untuk melihat perkembangan tabungan, riwayat setoran, dan target keberangkatan.
                </p>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-all duration-300 border-gray-200">
              <CardHeader>
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-3 sm:mb-4 bg-yellow-50">
                  <Award className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-primary" />
                </div>
                <CardTitle className="text-base sm:text-lg">Layanan Premium</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Hotel bintang 5 & pembimbing ahli
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs sm:text-sm text-gray-600">
                  Nikmati paket umroh lengkap dengan akomodasi premium dan pembimbing ibadah berpengalaman.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 text-white bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/20 mb-4 sm:mb-6">
            <BookOpen className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 px-4">
            Mulai Perjalanan Spiritual Anda Sekarang
          </h2>
          <p className="text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto opacity-90 px-4">
            Jangan tunda lagi impian bertemu Baitullah. Mulai menabung hari ini untuk keberangkatan esok
          </p>
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/20 px-4">
            <p className="opacity-90 text-xs sm:text-sm">
              Jl. Pangkaian Raya Gg. Dahlia, RT/02/RW.02, Cibuluh, Bogor Utara, Jawa Barat 16151
            </p>
            <p className="opacity-90 mt-1 sm:mt-2 text-xs sm:text-sm">
              0878-7479-0441 | Buka Senin-Minggu 08:00-17:00 WIB
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
