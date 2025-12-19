import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Upload, X, RefreshCw } from 'lucide-react';
import { db } from '../../config/firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';

const ClientsManagement = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({ institutionName: '', location: '', testimonial: '', rating: 5, logo: '', featured: false });

  const fetchClients = async () => {
    try {
      setLoading(true);
      const snapshot = await getDocs(collection(db, 'clients'));
      setClients(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchClients(); 
  }, []);

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('upload_preset', 'bansal');
      fd.append('cloud_name', 'drcfeoi6p');
      // Add compression parameters
      fd.append('quality', 'auto:good');
      fd.append('fetch_format', 'auto');
      const res = await fetch('https://api.cloudinary.com/v1_1/drcfeoi6p/image/upload', { method: 'POST', body: fd });
      const data = await res.json();
      setFormData(prev => ({ ...prev, logo: data.secure_url }));
      setUploading(false);
    } catch (error) {
      console.error('Error:', error);
      alert('Error uploading');
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingClient) {
        await updateDoc(doc(db, 'clients', editingClient.id), formData);
        alert('Updated!');
      } else {
        await addDoc(collection(db, 'clients'), formData);
        alert('Added!');
      }
      setShowModal(false);
      resetForm();
      fetchClients();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      try {
        await deleteDoc(doc(db, 'clients', id));
        alert('Deleted!');
        fetchClients();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleEdit = (client) => { setEditingClient(client); setFormData(client); setShowModal(true); };
  const resetForm = () => { setFormData({ institutionName: '', location: '', testimonial: '', rating: 5, logo: '', featured: false }); setEditingClient(null); };

  return (
    <div className="p-4 md:p-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Clients Management</h1>
        <div className="flex gap-2 md:gap-3 w-full md:w-auto">
          <button onClick={fetchClients} className="btn-secondary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /><span className="hidden sm:inline">Refresh</span></button>
          <button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base"><Plus size={18} /><span>Add</span></button>
        </div>
      </div>

      {loading ? <div className="flex justify-center py-12"><div className="spinner"></div></div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {clients.map((client) => (
            <div key={client.id} className="card p-4 md:p-6 hover-lift">
              {client.logo && <img src={client.logo} alt={client.institutionName} className="w-16 h-16 md:w-20 md:h-20 object-contain mb-3 md:mb-4" />}
              <h3 className="text-lg md:text-xl font-bold mb-1">{client.institutionName}</h3>
              <p className="text-xs md:text-sm text-gray-600 mb-2">{client.location}</p>
              <p className="text-xs md:text-sm text-gray-700 mb-3 line-clamp-2">{client.testimonial}</p>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">{[...Array(client.rating)].map((_, i) => <span key={i} className="text-yellow-400 text-sm md:text-base">★</span>)}</div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(client)} className="text-blue-600 hover:text-blue-800 p-1"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(client.id)} className="text-red-600 hover:text-red-800 p-1"><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">{editingClient ? 'Edit' : 'Add'} Client</h2>
              <button onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium mb-2">Institution Name *</label><input type="text" required value={formData.institutionName} onChange={(e) => setFormData({...formData, institutionName: e.target.value})} className="input-field" /></div>
              <div><label className="block text-sm font-medium mb-2">Location *</label><input type="text" required value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="input-field" /></div>
              <div><label className="block text-sm font-medium mb-2">Testimonial *</label><textarea required rows="3" value={formData.testimonial} onChange={(e) => setFormData({...formData, testimonial: e.target.value})} className="input-field" /></div>
              <div><label className="block text-sm font-medium mb-2">Rating *</label><select value={formData.rating} onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})} className="input-field"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option></select></div>
              <div><label className="block text-sm font-medium mb-2">Logo</label><div className="border-2 border-dashed border-blue-300 rounded-lg p-4 bg-blue-50/50"><input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" id="logo-upload" disabled={uploading} /><label htmlFor="logo-upload" className="cursor-pointer flex flex-col items-center"><Upload className="text-blue-600 mb-2" size={32} /><span className="text-sm text-blue-700 font-medium">{uploading ? 'Uploading...' : 'Click to upload'}</span></label></div>{formData.logo && <img src={formData.logo} alt="Logo" className="mt-4 w-32 h-32 object-contain" />}</div>
              <div className="flex items-center gap-2"><input type="checkbox" id="featured" checked={formData.featured} onChange={(e) => setFormData({...formData, featured: e.target.checked})} className="w-4 h-4" /><label htmlFor="featured" className="text-sm font-medium">Featured Client</label></div>
              <div className="flex gap-3 pt-4"><button type="submit" className="flex-1 btn-primary" disabled={uploading}>{editingClient ? 'Update' : 'Add'}</button><button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-secondary">Cancel</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientsManagement;
