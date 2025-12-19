import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  FolderOpen, 
  Users, 
  Image, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  Bell,
  User,
  Palette
} from 'lucide-react';
import { useAuth } from '../context/useAuth';

const AdminLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, admin } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Inquiries', path: '/admin/inquiries', icon: FileText },
    { name: 'Categories', path: '/admin/categories', icon: FolderOpen },
    { name: 'Clients', path: '/admin/clients', icon: Users },
    { name: 'Gallery', path: '/admin/gallery', icon: Image },
    { name: 'Theme', path: '/admin/theme', icon: Palette },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/admin/login');
    }
  };

  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    return paths.map((path, index) => ({
      name: path.charAt(0).toUpperCase() + path.slice(1),
      path: '/' + paths.slice(0, index + 1).join('/')
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`bg-gradient-to-b from-blue-600 to-blue-800 text-white fixed lg:sticky top-0 h-screen transition-all duration-300 z-40 overflow-y-auto ${
          isSidebarOpen ? 'w-64' : 'w-0 lg:w-20'
        }`}
      >
        <div className="p-4 border-b border-blue-700 flex items-center justify-between">
          {isSidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="bg-white text-blue-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm">
                BI
              </div>
              <div>
                <h2 className="font-bold text-sm">Kaushal School Furniture</h2>
                <p className="text-xs text-blue-200">Admin Panel</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden text-white hover:bg-blue-700 p-1 rounded"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="p-3 md:p-4 space-y-1 md:space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => window.innerWidth < 1024 && setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-all text-sm ${
                  isActive(item.path)
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'hover:bg-blue-700'
                }`}
              >
                <Icon size={18} />
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
              </Link>
            );
          })}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg hover:bg-red-600 transition-all text-sm"
          >
            <LogOut size={18} />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="px-3 md:px-4 py-3 md:py-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 md:gap-4 min-w-0">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="text-gray-600 hover:text-blue-600 p-1 shrink-0"
              >
                <Menu size={20} />
              </button>

              {/* Breadcrumbs */}
              <div className="hidden md:flex items-center gap-2 text-sm overflow-x-auto">
                {getBreadcrumbs().map((crumb, index) => (
                  <div key={crumb.path} className="flex items-center gap-2 shrink-0">
                    {index > 0 && <ChevronRight size={14} className="text-gray-400" />}
                    <Link
                      to={crumb.path}
                      className={`text-xs md:text-sm ${
                        index === getBreadcrumbs().length - 1
                          ? 'text-blue-600 font-semibold'
                          : 'text-gray-600 hover:text-blue-600'
                      }`}
                    >
                      {crumb.name}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4 shrink-0">
              <button className="relative p-1 md:p-2 text-gray-600 hover:text-blue-600">
                <Bell size={18} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="flex items-center gap-2 px-2 md:px-3 py-1 md:py-2 bg-gray-100 rounded-lg">
                <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  <User size={16} />
                </div>
                <div className="hidden md:block">
                  <p className="text-xs md:text-sm font-semibold text-gray-900 line-clamp-1">{admin?.name || 'Admin'}</p>
                  <p className="text-xs text-gray-600 line-clamp-1">{admin?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-0 md:p-6">
          {children}
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default AdminLayout;
