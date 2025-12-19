import { Download, FileText, Eye, CheckCircle } from 'lucide-react';

const Catalogue = () => {
  const catalogues = [
    {
      id: 1,
      title: 'Complete Product Catalogue 2025',
      description: 'Comprehensive catalogue featuring all our products including school furniture, whiteboards, and accessories',
      category: 'Complete',
      pages: 48,
      size: '12.5 MB',
      thumbnail: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
      downloadUrl: '#'
    },
    {
      id: 2,
      title: 'School Furniture Catalogue',
      description: 'Detailed catalogue of student desks, chairs, benches, and classroom furniture',
      category: 'School Furniture',
      pages: 24,
      size: '8.2 MB',
      thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
      downloadUrl: '#'
    },
    {
      id: 3,
      title: 'Whiteboards & Accessories',
      description: 'Complete range of whiteboards, greenboards, notice boards, and writing accessories',
      category: 'Whiteboards',
      pages: 16,
      size: '5.8 MB',
      thumbnail: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=400',
      downloadUrl: '#'
    },
    {
      id: 4,
      title: 'Laboratory Furniture',
      description: 'Specialized furniture for science labs, computer labs, and practical rooms',
      category: 'Laboratory',
      pages: 20,
      size: '7.4 MB',
      thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400',
      downloadUrl: '#'
    },
    {
      id: 5,
      title: 'Library Furniture',
      description: 'Reading tables, book racks, magazine stands, and library seating solutions',
      category: 'Library',
      pages: 18,
      size: '6.9 MB',
      thumbnail: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400',
      downloadUrl: '#'
    },
    {
      id: 6,
      title: 'Price List 2025',
      description: 'Updated price list for all products with bulk order discounts',
      category: 'Price List',
      pages: 8,
      size: '2.1 MB',
      thumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400',
      downloadUrl: '#'
    }
  ];

  const features = [
    { icon: CheckCircle, text: 'High-resolution product images' },
    { icon: CheckCircle, text: 'Detailed specifications' },
    { icon: CheckCircle, text: 'Dimension drawings' },
    { icon: CheckCircle, text: 'Material information' },
    { icon: CheckCircle, text: 'Customization options' },
    { icon: CheckCircle, text: 'Updated pricing' }
  ];

  const handleDownload = (catalogue) => {
    alert(`Downloading: ${catalogue.title}\nSize: ${catalogue.size}\n\nNote: This is a demo. In production, this would download the actual PDF file.`);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCA0IDEuNzkgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <FileText className="mx-auto mb-6 animate-float" size={64} />
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 animate-fade-in">Product Catalogues</h1>
            <p className="text-xl md:text-2xl text-blue-50 animate-fade-in" style={{animationDelay: '0.2s'}}>
              Download our comprehensive product catalogues and price lists
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8">
              What's Inside Our Catalogues
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                  <feature.icon className="text-blue-600 shrink-0" size={24} />
                  <span className="text-gray-700 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Catalogues Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {catalogues.map((catalogue, index) => (
              <div
                key={catalogue.id}
                className="card overflow-hidden hover-lift animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={catalogue.thumbnail}
                    alt={catalogue.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="badge-info">{catalogue.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{catalogue.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{catalogue.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <FileText size={16} />
                      {catalogue.pages} pages
                    </span>
                    <span>•</span>
                    <span>{catalogue.size}</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDownload(catalogue)}
                      className="flex-1 btn-primary"
                    >
                      <Download size={16} />
                      Download
                    </button>
                    <button className="btn-secondary btn-sm">
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Need a Custom Quote?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Our catalogues provide standard pricing. For bulk orders, custom requirements, or special discounts, please contact our sales team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">
                Request Custom Quote
              </a>
              <a href="/products" className="btn-secondary">
                Browse Products Online
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Subscribe to receive notifications when we release new catalogues and product updates
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="btn-primary bg-white text-blue-600 hover:bg-blue-50">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Catalogue;
