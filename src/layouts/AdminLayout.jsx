import { useState } from "react"
import { Outlet, Link, useLocation, useNavigate } from "react-router"
import { 
  LayoutDashboard, 
  Wallet, 
  Users, 
  Plane, 
  Settings,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  User,
  ChevronDown,
  Home,
  FileText,
  Calendar,
  BarChart3,
  Shield,
  HelpCircle,
  MapPin
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Mock user data
  const mockUsers = [
    {
      name: "Admin Niat Umroh",
      email: "admin@niatumroh.com",
      role: "Super Admin",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin-niat"
    }
  ]

  const user = mockUsers[0]

  // Navigation items
  const navItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin",
      badge: null
    },
    {
      title: "Tabungan",
      icon: Wallet,
      path: "/admin/tabungan",
      badge: "3"
    },
    {
      title: "Jamaah",
      icon: Users,
      path: "/admin/jamaah",
      badge: null
    },
    {
      title: "Travel",
      icon: Plane,
      path: "/admin/travel",
      badge: null
    },
    {
      title: "Tempat",
      icon: MapPin,
      path: "/admin/tempat",
      badge: null
    },
  ]

  const isActive = (path) => {
    if (path === "/admin" && location.pathname === "/admin") return true
    if (path !== "/admin" && location.pathname.startsWith(path)) return true
    return false
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_token")
    navigate("/login")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-26 px-4 border-b border-gray-200">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="p-2 rounded-lg">
              <img src="/logo.png" alt="Logo" className="h-16 w-16" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Niat Umroh</h1>
              <p className="text-xs text-gray-600">Admin Panel</p>
            </div>
          </Link>
          
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Scrollable sidebar content */}
        <div className="h-[calc(100vh-64px)] overflow-y-auto">
          {/* Main Navigation */}
          <nav className="p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Menu Utama
            </p>
            
            <ul className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.path)
                
                return (
                  <li key={item.title}>
                    <Link
                      to={item.path}
                      className={`
                        flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium
                        transition-colors duration-200
                        ${active 
                          ? 'bg-primary text-white' 
                          : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }
                      `}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="flex-1">{item.title}</span>
                      {item.badge && (
                        <Badge className={`
                          ${active 
                            ? 'bg-white text-primary' 
                            : 'bg-primary text-white'
                          }
                        `}>
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>

            {/* Support Section */}
            <div className="mt-8 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-start gap-3">
                <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Butuh Bantuan?</p>
                  <p className="text-xs text-blue-700 mt-1">
                    Hubungi tim IT untuk masalah teknis
                  </p>
                  <Button size="sm" variant="link" className="h-auto p-0 text-xs mt-1">
                    Buka Tiket Support
                  </Button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </aside>

      {/* Main Content Area dengan margin left untuk sidebar */}
      <div className="lg:ml-64">
        {/* Top Navigation - STICKY */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            {/* Left: Hamburger & Search */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      3
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel>Notifikasi</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="max-h-96 overflow-y-auto">
                    {[
                      { title: "Pembayaran Baru", message: "Ahmad Subarjo melakukan setoran Rp 1.000.000", time: "10m ago", unread: true },
                      { title: "Dokumen Diupload", message: "Siti Fatimah mengupload paspor", time: "1h ago", unread: true },
                      { title: "Paket Hampir Penuh", message: "Umroh Plus Turki tersisa 5 kursi", time: "2h ago", unread: false },
                      { title: "System Update", message: "Maintenance terjadwal hari Minggu", time: "1d ago", unread: false },
                    ].map((notif, idx) => (
                      <DropdownMenuItem key={idx} className="flex flex-col items-start p-3 cursor-pointer hover:bg-gray-50">
                        <div className="flex items-start justify-between w-full">
                          <div>
                            <p className="font-medium">{notif.title}</p>
                            <p className="text-sm text-gray-600">{notif.message}</p>
                          </div>
                          {notif.unread && (
                            <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                      </DropdownMenuItem>
                    ))}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="justify-center text-primary">
                    Lihat Semua Notifikasi
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Back to Home */}
              <Button
                variant="ghost"
                size="sm"
                asChild
              >
                <Link to="/">
                  <Home className="h-5 w-5 mr-2" />
                  <span className="hidden sm:inline">Homepage</span>
                </Link>
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.avatar} alt={user?.name} />
                      <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-gray-600">{user?.role}</p>
                    </div>
                    <ChevronDown className="h-4 w-4 hidden md:block" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/admin/profile" className="cursor-pointer">
                      <User className="h-4 w-4 mr-2" />
                      Profil
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/settings" className="cursor-pointer">
                      <Settings className="h-4 w-4 mr-2" />
                      Pengaturan
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/security" className="cursor-pointer">
                      <Shield className="h-4 w-4 mr-2" />
                      Keamanan
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="text-red-600 cursor-pointer"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Keluar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Main Content - Ini yang bisa discroll */}
        <main className="min-h-[calc(100vh-64px)]">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200">
          <div className="px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-sm text-gray-600">
                  © {new Date().getFullYear()} Niat Umroh. Hak cipta dilindungi.
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Admin Panel v1.0.0 • Terakhir diperbarui: 15 Jan 2026
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <Button variant="link" size="sm" asChild>
                  <Link to="/admin/privacy">Kebijakan Privasi</Link>
                </Button>
                <Button variant="link" size="sm" asChild>
                  <Link to="/admin/terms">Syarat & Ketentuan</Link>
                </Button>
                <Button variant="link" size="sm" asChild>
                  <Link to="/admin/support">Support</Link>
                </Button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
