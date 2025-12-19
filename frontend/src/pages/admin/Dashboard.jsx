import { useState, useEffect } from 'react';
import { Package, Users, MessageSquare, DollarSign, TrendingUp, Clock, RefreshCw } from 'lucide-react';
import { db } from '../../config/firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';

const Dashboard = () => {
  const [stats, setStats] = useState({
    products: 0,
    inquiries: 0,
    clients: 0,
    revenue: 0
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data from Firebase
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch products count
      const productsSnapshot = await getDocs(collection(db, 'products'));
      const productsCount = productsSnapshot.size;

      // Fetch inquiries count and recent inquiries
      const inquiriesRef = collection(db, 'inquiries');
      const inquiriesSnapshot = await getDocs(inquiriesRef);
      const inquiriesCount = inquiriesSnapshot.size;
      
      // Get recent 5 inquiries
      const recentInquiriesQuery = query(
        inquiriesRef,
        orderBy('inquiryDate', 'desc'),
        limit(5)
      );
      const recentInquiriesSnapshot = await getDocs(recentInquiriesQuery);
      const inquiriesData = recentInquiriesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Fetch clients count
      const clientsSnapshot = await getDocs(collection(db, 'clients'));
      const clientsCount = clientsSnapshot.size;

      // Update stats
      setStats({
        products: productsCount,
        inquiries: inquiriesCount,
        clients: clientsCount,
        revenue: '?12.5L' // This would come from your revenue collection
      });

      setRecentInquiries(inquiriesData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const statsConfig = [
    { title: 'Total Products', value: stats.products, icon: Package, color: 'teal', change: '+12%', trend: 'up' },
    { title: 'Total Inquiries', value: stats.inquiries, icon: MessageSquare, color: 'blue', change: '+23%', trend: 'up' },
    { title: 'Active Clients', value: stats.clients, icon: Users, color: 'green', change: '+8%', trend: 'up' },
    { title: 'Monthly Revenue', value: stats.revenue, icon: DollarSign, color: 'purple', change: '+15%', trend: 'up' }
  ];

  const recentActivities = [
    { id: 1, action: 'New product added', time: '10 minutes ago', icon: Package },
    { id: 2, action: 'Inquiry received', time: '1 hour ago', icon: MessageSquare },
    { id: 3, action: 'Client registered', time: '3 hours ago', icon: Users },
    { id: 4, action: 'Order completed', time: '5 hours ago', icon: TrendingUp }
  ];

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  return (
    <div className="p-4 md:p-0">
      {/* Header */}
      <div className="mb-6 md:mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1 md:mt-2 text-sm md:text-base">Welcome back! Here's what's happening today.</p>
        </div>
        <button
          onClick={fetchDashboardData}
          disabled={loading}
          className="btn-primary flex items-center gap-2 w-full md:w-auto justify-center text-sm md:text-base"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        {statsConfig.map((stat, index) => (
          <div key={index} className="card p-4 md:p-6 hover-lift">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <div className={`w-10 h-10 md:w-12 md:h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                <stat.icon className={`text-${stat.color}-600`} size={20} />
              </div>
              <span className={`text-xs md:text-sm font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
              {loading ? '...' : stat.value}
            </h3>
            <p className="text-gray-600 text-xs md:text-sm">{stat.title}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        {/* Recent Inquiries */}
        <div className="lg:col-span-2 card p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">Recent Inquiries</h2>
          
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-gray-500 text-sm">
                      Loading inquiries...
                    </td>
                  </tr>
                ) : recentInquiries.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-gray-500 text-sm">
                      No inquiries found
                    </td>
                  </tr>
                ) : (
                  recentInquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-sm">{inquiry.name || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">{inquiry.productName || inquiry.product || 'N/A'}</td>
                      <td className="py-3 px-4 text-gray-600 text-xs">{formatDate(inquiry.inquiryDate)}</td>
                      <td className="py-3 px-4">
                        <span className={`badge text-xs ${
                          inquiry.status === 'New' ? 'badge-success' :
                          inquiry.status === 'Pending' ? 'badge-warning' :
                          'badge-info'
                        }`}>
                          {inquiry.status || 'New'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-3">
            {loading ? (
              <div className="py-8 text-center text-gray-500 text-sm">
                Loading inquiries...
              </div>
            ) : recentInquiries.length === 0 ? (
              <div className="py-8 text-center text-gray-500 text-sm">
                No inquiries found
              </div>
            ) : (
              recentInquiries.map((inquiry) => (
                <div key={inquiry.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{inquiry.name || 'N/A'}</p>
                      <p className="text-gray-600 text-xs mt-1">{inquiry.productName || inquiry.product || 'N/A'}</p>
                    </div>
                    <span className={`badge text-xs shrink-0 ml-2 ${
                      inquiry.status === 'New' ? 'badge-success' :
                      inquiry.status === 'Pending' ? 'badge-warning' :
                      'badge-info'
                    }`}>
                      {inquiry.status || 'New'}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs">{formatDate(inquiry.inquiryDate)}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">Recent Activity</h2>
          <div className="space-y-3 md:space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-2 md:gap-3 pb-3 md:pb-4 border-b last:border-0">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <activity.icon className="text-blue-600" size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 font-medium text-xs md:text-sm">{activity.action}</p>
                  <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
                    <Clock size={10} />
                    {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
