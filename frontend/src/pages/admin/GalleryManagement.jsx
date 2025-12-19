import { useState, useEffect } from 'react';
import { Plus, Trash2, Upload, X, RefreshCw, Image as ImageIcon } from 'lucide-react';
import { db } from '../../config/firebase';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';

const GalleryManagement = () => {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    location: '',
    imageUrl: ''
  });

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const snapshot = await getDocs(collection(db, 'gallery'));
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setGallery(data.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate)));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching gallery:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);
      formDataUpload.append('upload_preset', 'bansal');
      formDataUpload.append('cloud_name', 'drcfeoi6p');
      // Add compression parameters
      formDataUpload.append('quality', 'auto:good');
      formDataUpload.append('fetch_format', 'auto');

      const response = await fetch(
        'https://api.cloudinary.com/v1_1/drcfeoi6p/image/upload',
        { method: 'POST', body: formDataUpload }
      );

      const data = await response.json();
      setFormData(prev => ({ ...prev, imageUrl: data.secure_url }));
      setUploading(false);
      alert('Image uploaded to Cloudinary!');
    } catch (error) {
      console.error('Error uploading:', error);
      alert('Error uploading image');
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'gallery'), {
        ...formData,
        uploadDate: new Date().toISOString()
      });
      alert('Image added to gallery!');
      setShowModal(false);
      resetForm();
      fetchGallery();
    } catch (error) {
      console.error('Error adding image:', error);
      alert('Error adding image');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this image?')) {
      try {
        await deleteDoc(doc(db, 'gallery', id));
        alert('Image deleted!');
        fetchGallery();
      } catch (error) {
        console.error('Error deleting:', error);
        alert('Error deleting image');
      }
    }
  };

  const resetForm = () => {
    setFormData({ title: '', category: '', location: '', imageUrl: '' });
  };

  return (
    <div className="p-4 md:p-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Gallery Management</h1>
        <div className="flex gap-2 md:gap-3 w-full md:w-auto">
          <button onClick={fetchGallery} className="btn-secondary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base">
            <Plus size={18} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><div className="spinner"></div></div>
      ) : gallery.length === 0 ? (
        <div className="card p-8 md:p-12 text-center">
          <ImageIcon className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 mb-4 text-sm md:text-base">No images in gallery</p>
          <button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary">
            Add Your First Image
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
          {gallery.map((item) => (
            <div key={item.id} className="card overflow-hidden group hover-lift">
              <div className="relative aspect-square">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white p-2 md:p-3 rounded-full hover:bg-red-600">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base line-clamp-1">{item.title}</h3>
                <p className="text-xs md:text-sm text-gray-600 mb-2 line-clamp-1">{item.location}</p>
                <span className="badge-info text-xs">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Add Image</h2>
              <button onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <input type="text" required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="input-field" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <select required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="input-field">
                  <option value="">Select Category</option>
                  <option value="School Furniture">School Furniture</option>
                  <option value="Whiteboards">Whiteboards</option>
                  <option value="Laboratory">Laboratory</option>
                  <option value="Library">Library</option>
                  <option value="Installations">Installations</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location *</label>
                <input type="text" required value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="input-field" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Upload Image *</label>
                <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 bg-blue-50/50">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="gallery-upload" required={!formData.imageUrl} disabled={uploading} />
                  <label htmlFor="gallery-upload" className="cursor-pointer flex flex-col items-center">
                    <Upload className="text-blue-600 mb-2" size={32} />
                    <span className="text-sm text-blue-700 font-medium">{uploading ? 'Uploading...' : 'Click to upload'}</span>
                  </label>
                </div>
                {formData.imageUrl && <img src={formData.imageUrl} alt="Preview" className="mt-4 w-full h-48 object-cover rounded" />}
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 btn-primary" disabled={uploading || !formData.imageUrl}>Add to Gallery</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryManagement;
