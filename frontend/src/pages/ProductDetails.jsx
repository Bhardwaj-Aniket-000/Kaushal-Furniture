import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Phone, MessageCircle, Download, ArrowLeft } from 'lucide-react';
import { db } from '../config/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { sendWhatsAppInquiry } from '../utils/whatsapp';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [formData, setFormData] = useState({
    customerName: '',
    institutionName: '',
    phone: '',
    email: '',
    address: '',
    quantity: '',
    deliveryTimeline: '',
    customization: '',
    preferredContact: 'Phone'
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const productData = { id: docSnap.id, ...docSnap.data() };
          setProduct(productData);
          setFormData(prev => ({ ...prev, productName: productData.name }));
        } else {
          setError('Product not found');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Failed to load product. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    loadProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Generate inquiry ID
    const inquiryId = 'INQ-' + Date.now().toString().slice(-6);
    
    const inquiryData = {
      ...formData,
      inquiryId,
      productId: product.id,
      productName: product.name,
      inquiryDate: new Date(),
      status: 'New',
      priority: 'Medium'
    };

    // Save to localStorage
    const existingInquiries = JSON.parse(localStorage.getItem('bansalInquiries') || '[]');
    existingInquiries.push(inquiryData);
    localStorage.setItem('bansalInquiries', JSON.stringify(existingInquiries));

    // Send WhatsApp message
    sendWhatsAppInquiry(inquiryData);

    alert('Inquiry submitted successfully! We will contact you soon.');
    setSubmitting(false);
    
    // Reset form
    setFormData({
      customerName: '',
      institutionName: '',
      phone: '',
      email: '',
      address: '',
      quantity: '',
      deliveryTimeline: '',
      customization: '',
      preferredContact: 'Phone',
      productName: product.name
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {error || 'Product not found'}
          </h2>
          <p className="text-gray-600 mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/products" className="btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Link to="/products" className="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6">
          <ArrowLeft size={20} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="card overflow-hidden mb-4">
              <div className="aspect-square w-full">
                <img
                  src={product.images?.[selectedImage] || product.images?.[0] || '/placeholder-product.png'}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-contain bg-gray-50"
                />
              </div>
            </div>
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`border-2 rounded-lg overflow-hidden transition-all duration-200 ${
                      selectedImage === index 
                        ? 'border-blue-600 ring-2 ring-teal-200' 
                        : 'border-gray-200 hover:border-blue-400'
                    }`}
                  >
                    <div className="aspect-square">
                      <img 
                        src={img} 
                        alt={`${product.name} ${index + 1}`} 
                        loading="lazy"
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <span className="badge-info mb-3 inline-block">{product.category}</span>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">Product Code: {product.productCode}</p>
            
            <div className="flex items-center gap-3 mb-6">
              {product.stockStatus && (
                <span className={`badge ${
                  product.stockStatus === 'In Stock' ? 'badge-success' :
                  product.stockStatus === 'Out of Stock' ? 'badge-danger' :
                  'badge-warning'
                }`}>
                  {product.stockStatus}
                </span>
              )}
              {product.price && (
                <span className="text-2xl font-bold text-blue-600">{product.price}</span>
              )}
            </div>

            <p className="text-gray-700 mb-6">{product.description}</p>

            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="card p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Specifications</h3>
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key} className="border-b last:border-0">
                        <td className="py-3 font-semibold text-gray-700 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </td>
                        <td className="py-3 text-gray-600">
                          {Array.isArray(value) ? value.join(', ') : value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="card p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="text-green-500 shrink-0 mt-1" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <a href="tel:+918307477229" className="btn-primary flex items-center gap-2">
                <Phone size={20} />
                Call Now
              </a>
              <a
                href="https://wa.me/918307477229"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
              <button className="btn-secondary flex items-center gap-2">
                <Download size={20} />
                Catalogue
              </button>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="card p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Product Inquiry</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                School/Institution Name *
              </label>
              <input
                type="text"
                required
                value={formData.institutionName}
                onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="10-digit mobile number"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Address (City, State, Pincode)
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Quantity Required
              </label>
              <input
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Delivery Timeline
              </label>
              <input
                type="text"
                value={formData.deliveryTimeline}
                onChange={(e) => setFormData({ ...formData, deliveryTimeline: e.target.value })}
                className="input-field"
                placeholder="e.g., 2 weeks"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Requirements / Customization
              </label>
              <textarea
                rows="4"
                value={formData.customization}
                onChange={(e) => setFormData({ ...formData, customization: e.target.value })}
                className="input-field"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Preferred Contact Method
              </label>
              <select
                value={formData.preferredContact}
                onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                className="input-field"
              >
                <option value="Phone">Phone</option>
                <option value="Email">Email</option>
                <option value="WhatsApp">WhatsApp</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Inquiry'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
