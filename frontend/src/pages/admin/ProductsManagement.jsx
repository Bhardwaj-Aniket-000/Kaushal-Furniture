import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Upload, X, RefreshCw } from 'lucide-react';
import { db } from '../../config/firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';

const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [uploading, setUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', productCode: '', category: '', shortDescription: '', price: 'Request Quote', stockStatus: 'In Stock', images: []
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      console.log('Fetching products from Firestore...');
      const snapshot = await getDocs(collection(db, 'products'));
      console.log('Products fetched:', snapshot.docs.length);
      const productsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(productsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      alert('Error loading products: ' + error.message + '\nPlease check Firestore rules.');
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchProducts();
    
    // Real-time categories listener
    const unsubscribe = onSnapshot(collection(db, 'categories'), (snapshot) => {
      const categoriesData = snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }));
      console.log('Categories fetched:', categoriesData.length);
      setCategories(categoriesData);
    }, (error) => {
      console.error('Error fetching categories:', error);
    });

    return () => unsubscribe();
  }, []);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    setUploading(true);
    try {
      const urls = await Promise.all(files.map(async (file) => {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('upload_preset', 'bansal');
        fd.append('cloud_name', 'drcfeoi6p');
        // Add compression parameters
        fd.append('quality', 'auto:good');
        fd.append('fetch_format', 'auto');
        const res = await fetch('https://api.cloudinary.com/v1_1/drcfeoi6p/image/upload', { method: 'POST', body: fd });
        const data = await res.json();
        return data.secure_url;
      }));
      setFormData(prev => ({ ...prev, images: [...prev.images, ...urls] }));
      setUploading(false);
    } catch (error) {
      console.error('Error:', error);
      alert('Error uploading');
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.productCode || !formData.category) {
      alert('Please fill all required fields');
      return;
    }
    
    if (formData.images.length === 0) {
      alert('Please upload at least one image');
      return;
    }
    
    try {
      if (editingProduct) {
        await updateDoc(doc(db, 'products', editingProduct.id), { 
          ...formData, 
          updatedAt: new Date().toISOString() 
        });
        alert('Product updated successfully!');
      } else {
        await addDoc(collection(db, 'products'), { 
          ...formData, 
          createdAt: new Date().toISOString(), 
          updatedAt: new Date().toISOString() 
        });
        alert('Product added successfully!');
      }
      setShowModal(false);
      resetForm();
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
        alert('Deleted!');
        fetchProducts();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleEdit = (product) => { setEditingProduct(product); setFormData(product); setShowModal(true); };
  const resetForm = () => { setFormData({ name: '', productCode: '', category: '', shortDescription: '', price: 'Request Quote', stockStatus: 'In Stock', images: [] }); setEditingProduct(null); };
  const removeImage = (index) => { setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) })); };

  return (
    <div className="p-4 md:p-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Products Management</h1>
        <div className="flex gap-2 md:gap-3 w-full md:w-auto">
          <button onClick={fetchProducts} className="btn-secondary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /><span className="hidden sm:inline">Refresh</span></button>
          <button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary flex items-center justify-center gap-2 flex-1 md:flex-initial text-sm md:text-base"><Plus size={18} /><span>Add</span></button>
        </div>
      </div>

      {loading ? <div className="flex justify-center py-12"><div className="spinner"></div></div> : products.length === 0 ? (
        <div className="card p-8 md:p-12 text-center"><p className="text-gray-500 mb-4 text-sm md:text-base">No products</p><button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary">Add First Product</button></div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block card overflow-hidden"><div className="overflow-x-auto"><table className="w-full"><thead className="bg-blue-50"><tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Image</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Name</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Code</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Category</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-blue-900 uppercase">Status</th>
            <th className="px-4 py-3 text-center text-xs font-medium text-blue-900 uppercase">Actions</th>
          </tr></thead><tbody className="divide-y divide-gray-200">{products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-4 py-3">{product.images?.[0] ? <img src={product.images[0]} alt={product.name} className="w-12 h-12 object-cover rounded" /> : <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">No</div>}</td>
              <td className="px-4 py-3 font-medium text-sm">{product.name}</td>
              <td className="px-4 py-3 text-sm">{product.productCode}</td>
              <td className="px-4 py-3"><span className="badge-info text-xs">{product.category}</span></td>
              <td className="px-4 py-3"><span className={`badge text-xs ${product.stockStatus === 'In Stock' ? 'badge-success' : 'badge-danger'}`}>{product.stockStatus}</span></td>
              <td className="px-4 py-3"><div className="flex gap-2 justify-center"><button onClick={() => handleEdit(product)} className="text-blue-600 hover:text-blue-800 p-1"><Edit size={16} /></button><button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800 p-1"><Trash2 size={16} /></button></div></td>
            </tr>
          ))}</tbody></table></div></div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {products.map((product) => (
              <div key={product.id} className="card p-4">
                <div className="flex gap-3">
                  <div className="shrink-0">
                    {product.images?.[0] ? <img src={product.images[0]} alt={product.name} className="w-20 h-20 object-cover rounded" /> : <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">No Image</div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">{product.name}</h3>
                    <p className="text-xs text-gray-600 mb-2">Code: {product.productCode}</p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="badge-info text-xs">{product.category}</span>
                      <span className={`badge text-xs ${product.stockStatus === 'In Stock' ? 'badge-success' : 'badge-danger'}`}>{product.stockStatus}</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(product)} className="flex-1 btn-secondary text-xs py-2 flex items-center justify-center gap-1"><Edit size={14} />Edit</button>
                      <button onClick={() => handleDelete(product.id)} className="px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"><div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"><div className="p-6">
          <div className="flex justify-between items-center mb-4"><h2 className="text-2xl font-bold">{editingProduct ? 'Edit' : 'Add'} Product</h2><button onClick={() => setShowModal(false)}><X size={24} /></button></div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="block text-sm font-medium mb-2">Name *</label><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="input-field" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-2">Code *</label><input type="text" required value={formData.productCode} onChange={(e) => setFormData({...formData, productCode: e.target.value})} className="input-field" /></div>
              <div><label className="block text-sm font-medium mb-2">Category *</label><select required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="input-field"><option value="">Select Category</option>{categories.map((cat) => (<option key={cat.id} value={cat.name}>{cat.name}</option>))}</select></div>
            </div>
            <div><label className="block text-sm font-medium mb-2">Description *</label><textarea required rows="3" value={formData.shortDescription} onChange={(e) => setFormData({...formData, shortDescription: e.target.value})} className="input-field" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-2">Price</label><input type="text" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="input-field" /></div>
              <div><label className="block text-sm font-medium mb-2">Status</label><select value={formData.stockStatus} onChange={(e) => setFormData({...formData, stockStatus: e.target.value})} className="input-field"><option value="In Stock">In Stock</option><option value="Out of Stock">Out of Stock</option></select></div>
            </div>
            <div><label className="block text-sm font-medium mb-2">Images</label>
              <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 bg-blue-50/50"><input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" disabled={uploading} /><label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center"><Upload className="text-blue-600 mb-2" size={32} /><span className="text-sm text-blue-700 font-medium">{uploading ? 'Uploading...' : 'Click to upload'}</span></label></div>
              {formData.images?.length > 0 && <div className="grid grid-cols-4 gap-2 mt-4">{formData.images.map((url, index) => (<div key={index} className="relative group"><img src={url} alt={`Product ${index + 1}`} className="w-full h-24 object-cover rounded border-2 border-gray-200" /><button type="button" onClick={() => removeImage(index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"><X size={16} /></button></div>))}</div>}
            </div>
            <div className="flex gap-3 pt-4 border-t"><button type="submit" className="flex-1 btn-primary" disabled={uploading}>{uploading ? 'Uploading...' : editingProduct ? 'Update' : 'Add'} Product</button><button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-secondary">Cancel</button></div>
          </form>
        </div></div></div>
      )}
    </div>
  );
};

export default ProductsManagement;
