import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, RefreshCw, Upload, Image as ImageIcon } from 'lucide-react';
import { db } from '../../config/firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';

const CategoriesManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', image: '' });
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const snapshot = await getDocs(collection(db, 'categories'));
      setCategories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchCategories(); 
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.description) {
      alert('Please fill all required fields');
      return;
    }
    
    try {
      if (editingCategory) {
        await updateDoc(doc(db, 'categories', editingCategory.id), formData);
        alert('Category updated successfully!');
      } else {
        await addDoc(collection(db, 'categories'), formData);
        alert('Category added successfully!');
      }
      setShowModal(false);
      resetForm();
      fetchCategories();
    } catch (error) {
      console.error('Error saving category:', error);
      alert('Error saving category: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      try {
        await deleteDoc(doc(db, 'categories', id));
        alert('Deleted!');
        fetchCategories();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    try {
      setUploading(true);
      
      // Upload to Cloudinary (unsigned upload - no API key needed)
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'bansal');
      formData.append('cloud_name', 'drcfeoi6p');
      // Add compression parameters
      formData.append('quality', 'auto:good');
      formData.append('fetch_format', 'auto');
      
      const response = await fetch('https://api.cloudinary.com/v1_1/drcfeoi6p/image/upload', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      
      if (data.secure_url) {
        // Update form data and preview
        setFormData(prev => ({ ...prev, image: data.secure_url }));
        setImagePreview(data.secure_url);
      } else {
        throw new Error('Upload failed');
      }
      
      setUploading(false);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Image upload failed: ' + error.message);
      setUploading(false);
    }
  };

  const handleEdit = (category) => { 
    setEditingCategory(category); 
    setFormData({ name: category.name, description: category.description, image: category.image || '' }); 
    setImagePreview(category.image || '');
    setShowModal(true); 
  };
  
  const resetForm = () => { 
    setFormData({ name: '', description: '', image: '' }); 
    setEditingCategory(null); 
    setImagePreview('');
  };

  return (
    <div className="p-4 md:p-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Categories Management</h1>
        <div className="flex gap-2 md:gap-3 w-full md:w-auto">
          <button onClick={fetchCategories} className="btn-secondary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base">
            <Plus size={18} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {loading ? <div className="flex justify-center py-12"><div className="spinner"></div></div> : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Image</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Description</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase">Products</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {categories.length > 0 ? categories.map((category) => (
                    <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                          {category.image ? (
                            <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="text-gray-400" size={20} />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-gray-900">{category.name}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-600 max-w-md">{category.description}</div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                          {category.productCount || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => handleEdit(category)} 
                            className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-50 rounded-lg"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDelete(category.id)} 
                            className="text-red-600 hover:text-red-800 transition-colors p-2 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="5" className="px-4 py-12 text-center text-gray-500">
                        No categories found. Click "Add" to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {categories.length > 0 ? categories.map((category) => (
              <div key={category.id} className="card p-4">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center shrink-0">
                    {category.image ? (
                      <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="text-gray-400" size={24} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-gray-900 text-lg">{category.name}</h3>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 shrink-0">
                        {category.productCount || 0}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{category.description}</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEdit(category)} 
                        className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center gap-2"
                      >
                        <Edit size={16} />
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(category.id)} 
                        className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )) : (
              <div className="card p-8 text-center text-gray-500">
                <p>No categories found.</p>
                <p className="text-sm mt-2">Click "Add" button to create one.</p>
              </div>
            )}
          </div>
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">{editingCategory ? 'Edit' : 'Add'} Category</h2>
              <button onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category Image</label>
                <div className="flex items-center gap-4">
                  {imagePreview ? (
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
                      <ImageIcon className="text-gray-400" size={32} />
                    </div>
                  )}
                  <label className="flex-1 cursor-pointer">
                    <div className="btn-secondary flex items-center justify-center gap-2">
                      <Upload size={18} />
                      {uploading ? 'Uploading...' : 'Upload Image'}
                    </div>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="hidden" 
                      disabled={uploading}
                    />
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-2">Recommended: Square image (500x500px)</p>
              </div>
              <div><label className="block text-sm font-medium mb-2">Name *</label><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="input-field" /></div>
              <div><label className="block text-sm font-medium mb-2">Description *</label><textarea required rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="input-field" /></div>
              <div className="flex gap-3 pt-4"><button type="submit" className="flex-1 btn-primary" disabled={uploading}>{editingCategory ? 'Update' : 'Add'}</button><button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-secondary">Cancel</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesManagement;
