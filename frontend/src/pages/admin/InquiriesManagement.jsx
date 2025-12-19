import { useState, useEffect } from 'react';
import { Eye, Trash2, RefreshCw, X, MessageSquare } from 'lucide-react';
import { db } from '../../config/firebase';
import { collection, getDocs, deleteDoc, doc, updateDoc, onSnapshot } from 'firebase/firestore';

const InquiriesManagement = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const snapshot = await getDocs(collection(db, 'inquiries'));
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setInquiries(data.sort((a, b) => new Date(b.inquiryDate) - new Date(a.inquiryDate)));
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    // Real-time listener for live updates
    const unsubscribe = onSnapshot(collection(db, 'inquiries'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setInquiries(data.sort((a, b) => new Date(b.inquiryDate) - new Date(a.inquiryDate)));
      setLoading(false);
    }, (error) => {
      console.error('Error:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateDoc(doc(db, 'inquiries', id), { status: newStatus });
      alert('Status updated!');
      fetchInquiries();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this inquiry?')) {
      try {
        await deleteDoc(doc(db, 'inquiries', id));
        alert('Deleted!');
        fetchInquiries();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="p-4 md:p-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Inquiries Management</h1>
          <p className="text-gray-600 mt-1 text-sm md:text-base">Total: {inquiries.length}</p>
        </div>
        <button onClick={fetchInquiries} className="btn-primary flex items-center justify-center gap-2 w-full md:w-auto text-sm md:text-base">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><div className="spinner"></div></div>
      ) : inquiries.length === 0 ? (
        <div className="card p-8 md:p-12 text-center">
          <MessageSquare className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 text-sm md:text-base">No inquiries yet</p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Phone</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Product</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Status</th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-blue-900 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {inquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-sm">{inquiry.name}</td>
                      <td className="px-4 py-3 text-xs">{inquiry.email}</td>
                      <td className="px-4 py-3 text-xs">{inquiry.phone}</td>
                      <td className="px-4 py-3 text-xs">{inquiry.productName || 'General'}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{formatDate(inquiry.inquiryDate)}</td>
                      <td className="px-4 py-3">
                        <select
                          value={inquiry.status || 'New'}
                          onChange={(e) => handleStatusChange(inquiry.id, e.target.value)}
                          className={`text-xs rounded px-2 py-1 border-2 font-medium ${
                            inquiry.status === 'New' ? 'bg-green-100 text-green-800 border-green-300' :
                            inquiry.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                            inquiry.status === 'Responded' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                            'bg-gray-100 text-gray-800 border-gray-300'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Pending">Pending</option>
                          <option value="Responded">Responded</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2 justify-center">
                          <button onClick={() => setSelectedInquiry(inquiry)} className="text-blue-600 hover:text-blue-800 p-1">
                            <Eye size={16} />
                          </button>
                          <button onClick={() => handleDelete(inquiry.id)} className="text-red-600 hover:text-red-800 p-1">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {inquiries.map((inquiry) => (
              <div key={inquiry.id} className="card p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-sm mb-1">{inquiry.name}</h3>
                    <p className="text-xs text-gray-600 mb-1">{inquiry.email}</p>
                    <p className="text-xs text-gray-600">{inquiry.phone}</p>
                  </div>
                  <select
                    value={inquiry.status || 'New'}
                    onChange={(e) => handleStatusChange(inquiry.id, e.target.value)}
                    className={`text-xs rounded px-2 py-1 border-2 font-medium shrink-0 ${
                      inquiry.status === 'New' ? 'bg-green-100 text-green-800 border-green-300' :
                      inquiry.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                      inquiry.status === 'Responded' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                      'bg-gray-100 text-gray-800 border-gray-300'
                    }`}
                  >
                    <option value="New">New</option>
                    <option value="Pending">Pending</option>
                    <option value="Responded">Responded</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <p className="text-xs text-gray-500 mb-2"><span className="font-medium">Product:</span> {inquiry.productName || 'General'}</p>
                <p className="text-xs text-gray-500 mb-3">{formatDate(inquiry.inquiryDate)}</p>
                <div className="flex gap-2">
                  <button onClick={() => setSelectedInquiry(inquiry)} className="flex-1 btn-secondary text-xs py-2 flex items-center justify-center gap-1">
                    <Eye size={14} />View Details
                  </button>
                  <button onClick={() => handleDelete(inquiry.id)} className="px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {selectedInquiry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Inquiry Details</h2>
              <button onClick={() => setSelectedInquiry(null)}><X size={24} /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-500 mb-1">Name</label><p className="font-medium">{selectedInquiry.name}</p></div>
                <div><label className="block text-sm font-medium text-gray-500 mb-1">Status</label><p><span className={`badge ${selectedInquiry.status === 'New' ? 'badge-success' : selectedInquiry.status === 'Pending' ? 'badge-warning' : 'badge-info'}`}>{selectedInquiry.status || 'New'}</span></p></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-500 mb-1">Email</label><p className="break-all text-sm">{selectedInquiry.email}</p></div>
                <div><label className="block text-sm font-medium text-gray-500 mb-1">Phone</label><p className="text-sm">{selectedInquiry.phone}</p></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-500 mb-1">Product</label><p>{selectedInquiry.productName || 'General'}</p></div>
              <div><label className="block text-sm font-medium text-gray-500 mb-1">Message</label><p className="mt-2 p-4 bg-gray-50 rounded text-sm">{selectedInquiry.message}</p></div>
              <div><label className="block text-sm font-medium text-gray-500 mb-1">Date</label><p className="text-sm">{formatDate(selectedInquiry.inquiryDate)}</p></div>
            </div>
            <button onClick={() => setSelectedInquiry(null)} className="mt-6 btn-primary w-full">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InquiriesManagement;
