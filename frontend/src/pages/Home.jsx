import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle, 
  Star, 
  Award, 
  Users, 
  Package, 
  MapPin,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { db } from '../config/firebase';
import { collection, getDocs } from 'firebase/firestore';

const Home = () => {
  const [currentBannerSlide, setCurrentBannerSlide] = useState(0);
  const [currentTestimonialSlide, setCurrentTestimonialSlide] = useState(0);
  
  // Banner images array - using local assets from src/assets folder
  const banners = [
    new URL('../assets/banner1.jpg', import.meta.url).href,
    new URL('../assets/banner2.jpg', import.meta.url).href,
    new URL('../assets/banner3.jpg', import.meta.url).href,
    new URL('../assets/banner4.jpg', import.meta.url).href,
    new URL('../assets/banner5.jpg', import.meta.url).href
  ];

  // Auto-slide effect for banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBannerSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const nextSlide = () => {
    setCurrentBannerSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentBannerSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };
  
  const [stats, setStats] = useState({
    experience: 0,
    schools: 0,
    products: 0,
    cities: 0
  });

  const [categories, setCategories] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [products, setProducts] = useState([]);
  const [clients, setClients] = useState([]);
  
  const featuredProducts = products.slice(0, 6);
  const featuredClients = clients.filter(c => c.featured).slice(0, 3);

  // Fetch categories from Firebase with real-time updates
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'categories'));
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        console.log('Categories fetched:', data); // Debug log
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
    
    // Refresh every 10 seconds to ensure live updates
    const interval = setInterval(fetchCategories, 10000);
    return () => clearInterval(interval);
  }, []);

  // Fetch gallery images from Firebase
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'gallery'));
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setGalleryImages(data.slice(0, 8)); // Show only 8 images
      } catch (error) {
        console.error('Error fetching gallery:', error);
      }
    };
    fetchGallery();
  }, []);

  // Fetch products from Firebase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'products'));
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  // Fetch clients from Firebase
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'clients'));
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setClients(data);
      } catch (error) {
        console.error('Error fetching clients:', error);
      }
    };
    fetchClients();
  }, []);

  // Animated counter effect
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      experience: 25,
      schools: 5000,
      products: 50000,
      cities: 100
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setStats({
        experience: Math.floor((targets.experience / steps) * step),
        schools: Math.floor((targets.schools / steps) * step),
        products: Math.floor((targets.products / steps) * step),
        cities: Math.floor((targets.cities / steps) * step)
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Auto-slide for testimonials
  useEffect(() => {
    if (featuredClients.length === 0) return;
    
    const timer = setInterval(() => {
      setCurrentTestimonialSlide((prev) => (prev + 1) % featuredClients.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredClients.length]);

  const whyChooseUs = [
    {
      title: 'Premium Quality',
      description: 'High-grade materials and superior craftsmanship',
      icon: Award
    },
    {
      title: '25+ Years Experience',
      description: 'Trusted by thousands of schools nationwide',
      icon: Star
    },
    {
      title: 'Customization Available',
      description: 'Tailored solutions to meet your specific needs',
      icon: Package
    },
    {
      title: 'Pan-India Delivery',
      description: 'Efficient delivery network across 100+ cities',
      icon: MapPin
    },
    {
      title: 'ISO Certified',
      description: 'Quality assurance with ISO 9001:2015 certification',
      icon: CheckCircle
    },
    {
      title: 'After-Sales Support',
      description: 'Dedicated customer service and warranty support',
      icon: Users
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Banner Slider */}
      <section className="relative w-full bg-gray-50 overflow-hidden">
        {/* Banner Images */}
        <div className="relative w-full">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`transition-opacity duration-1000 ${
                index === currentBannerSlide 
                  ? 'opacity-100 relative' 
                  : 'opacity-0 absolute inset-0 pointer-events-none'
              }`}
            >
              <img
                src={banner}
                alt={`Banner ${index + 1}`}
                loading="lazy"
                className="w-full h-auto object-contain md:object-cover min-h-[200px] md:min-h-[400px] lg:min-h-[500px]"
              />
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg transition-all z-10 hover:scale-110"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 md:p-3 rounded-full shadow-lg transition-all z-10 hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2 z-10">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBannerSlide(index)}
              className="h-2 md:h-3 rounded-full transition-all"
              style={{
                backgroundColor: index === currentBannerSlide ? 'var(--color-primary)' : 'rgba(255,255,255,0.6)',
                width: index === currentBannerSlide ? '2rem' : '0.75rem'
              }}
              onMouseEnter={(e) => !index === currentBannerSlide && (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.8)')}
              onMouseLeave={(e) => !index === currentBannerSlide && (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.6)')}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Product Categories Horizontal Slider */}
      <section className="py-8 md:py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 md:mb-4">Our Product Categories</h2>
            <p className="text-sm md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              Comprehensive range of educational furniture and equipment
            </p>
          </div>

          {/* Horizontal Scrollable Container */}
          <div className="relative">
            <div className="flex gap-3 md:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide px-1 md:px-2">
              {categories.length > 0 ? categories.map((category, index) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.name}`}
                  className="card p-3 md:p-6 text-center group shrink-0 w-44 md:w-72 snap-center animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div 
                    className="w-14 h-14 md:w-20 md:h-20 mx-auto mb-2 md:mb-4 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 overflow-hidden"
                    style={{ backgroundColor: 'var(--color-light)' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-light)'}
                  >
                    {category.image ? (
                      <img 
                        src={category.image} 
                        alt={category.name} 
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package 
                        className="transition-colors" 
                        style={{ color: 'var(--color-primary)' }}
                        size={24} 
                      />
                    )}
                  </div>
                  <h3 className="text-sm md:text-xl font-bold text-gray-900 mb-1 md:mb-2 line-clamp-1">{category.name}</h3>
                  <p className="text-gray-600 text-xs md:text-sm mb-2 md:mb-4 line-clamp-2">{category.description}</p>
                  <span 
                    className="text-xs md:text-base font-semibold group-hover:underline inline-flex items-center gap-1"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    Explore <ArrowRight size={12} className="md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              )) : (
                <div className="text-center py-8 w-full">
                  <p className="text-gray-500">No categories available</p>
                </div>
              )}
            </div>
            
            {/* Scroll Hint */}
            <div className="text-center mt-3 md:mt-6">
              <p className="text-xs md:text-sm text-gray-500">← Scroll to see more →</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 md:py-20 bg-linear-to-br from-blue-600 via-blue-500 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCA0IDEuNzkgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold mb-2 md:mb-3 text-white">{stats.experience}+</div>
              <div className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-lg">Years Experience</div>
            </div>
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold mb-2 md:mb-3 text-white">{stats.schools}+</div>
              <div className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-lg">Happy Schools</div>
            </div>
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold mb-2 md:mb-3 text-white">{stats.products}+</div>
              <div className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-lg">Products Delivered</div>
            </div>
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold mb-2 md:mb-3 text-white">{stats.cities}+</div>
              <div className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-lg">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">
              Explore our most popular furniture solutions
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="card overflow-hidden">
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="badge-info">{product.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.shortDescription}</p>
                  <div className="flex gap-2">
                    <Link
                      to={`/products/${product.id}`}
                      className="flex-1 btn-primary text-center text-sm py-2"
                    >
                      View Details
                    </Link>
                    <Link
                      to={`/contact?product=${product.name}`}
                      className="flex-1 btn-secondary text-center text-sm py-2"
                    >
                      Inquire
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/products" className="btn-primary">
              View All Products
              <ArrowRight className="inline ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Why Choose Kaushal School Furniture?</h2>
            <p className="section-subtitle">
              Your trusted partner for educational furniture solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="card p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                    <Icon className="text-blue-600" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section with Border Image */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Image Side with Border Effect */}
            <div className="relative animate-fade-in">
              <div className="about-one__image__border wow fadeInUp animated relative" data-wow-delay="200ms" style={{visibility: 'visible', animationDelay: '200ms', animationName: 'fadeInUp'}}>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img 
                    src={new URL('../assets/banner1.jpg', import.meta.url).href}
                    alt="Quality School Furniture Manufacturing" 
                    loading="lazy"
                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 border-8 border-blue-600 rounded-2xl pointer-events-none"></div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-600 rounded-full opacity-20 blur-2xl"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-500 rounded-full opacity-20 blur-2xl"></div>
              </div>
            </div>

            {/* Content Side */}
            <div className="animate-fade-in" style={{animationDelay: '0.3s'}}>
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
                  About Kaushal School Furniture
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Crafting Excellence in Educational Furniture Since 1998
              </h2>
              
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                At Kaushal School Furniture, we are dedicated to creating innovative and durable furniture solutions that enhance the learning environment. With over 25 years of expertise, we have become a trusted name in the educational furniture industry across India.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Premium Quality Materials</h4>
                    <p className="text-gray-600">We use only the finest materials to ensure durability and longevity of our furniture products.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Ergonomic Design</h4>
                    <p className="text-gray-600">Our furniture is designed keeping student comfort and health in mind, promoting better posture and concentration.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Customization Options</h4>
                    <p className="text-gray-600">We offer tailored solutions to match your institution's specific requirements and aesthetic preferences.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="text-white" size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Nationwide Service</h4>
                    <p className="text-gray-600">With our extensive distribution network, we deliver quality furniture to schools across 100+ cities in India.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/about" className="btn-primary group">
                  Learn More About Us
                  <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">
              Trusted by leading educational institutions
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {featuredClients.length > 0 && (
              <div className="card p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={featuredClients[currentTestimonialSlide].institutionLogo}
                    alt={featuredClients[currentTestimonialSlide].institutionName}
                    loading="lazy"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-lg">{featuredClients[currentTestimonialSlide].clientName}</h4>
                    <p className="text-gray-600 text-sm">{featuredClients[currentTestimonialSlide].designation}</p>
                    <p className="text-blue-600 font-semibold">{featuredClients[currentTestimonialSlide].institutionName}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(featuredClients[currentTestimonialSlide].rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>

                <p className="text-gray-700 text-lg italic">
                  "{featuredClients[currentTestimonialSlide].testimonial}"
                </p>

                <div className="flex justify-center gap-2 mt-6">
                  {featuredClients.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonialSlide(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentTestimonialSlide ? 'bg-blue-600' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {featuredClients.length > 0 && (
              <>
                <button
                  onClick={() => setCurrentTestimonialSlide((prev) => (prev - 1 + featuredClients.length) % featuredClients.length)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() => setCurrentTestimonialSlide((prev) => (prev + 1) % featuredClients.length)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>

          <div className="text-center mt-8">
            <Link to="/clients" className="btn-primary">
              View All Testimonials
            </Link>
          </div>
        </div>
      </section>

      {/* Client Names Marquee */}
      {clients.length > 0 && (
        <section className="py-12 bg-white overflow-hidden">
          <div className="container mx-auto px-4 mb-6">
            <h3 className="text-2xl font-bold text-center text-gray-900">
              Trusted by {clients.length}+ Schools & Institutions
            </h3>
          </div>
          <div className="flex gap-8 animate-marquee">
            {[...clients, ...clients].map((client, index) => (
              <div key={`${client.id}-${index}`} className="shrink-0">
                <div className="px-6 py-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-blue-800 font-semibold whitespace-nowrap">
                    {client.institutionName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Work Gallery</h2>
            <p className="section-subtitle">
              See our installations across India
            </p>
          </div>

          {galleryImages.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {galleryImages.map((image, index) => (
                <Link
                  key={image.id}
                  to="/gallery"
                  className="group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in"
                  style={{animationDelay: `${index * 0.05}s`}}
                >
                  <img
                    src={image.imageUrl}
                    alt={image.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No gallery images available</p>
            </div>
          )}

          <div className="text-center mt-8">
            <Link to="/gallery" className="btn-primary">
              View Full Gallery
              <ArrowRight className="inline ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-linear-to-br from-blue-600 via-blue-500 to-cyan-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCA0IDEuNzkgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '1.5s'}}></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 md:mb-6 animate-fade-in text-white">
            Ready to Transform Your Educational Space?
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-6 md:mb-10 max-w-3xl mx-auto animate-fade-in" style={{animationDelay: '0.2s'}}>
            Get in touch with us for customized furniture solutions tailored to your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-5 justify-center animate-fade-in" style={{animationDelay: '0.4s'}}>
            <Link to="/contact" className="btn-primary bg-white text-blue-600 hover:bg-blue-50 shadow-2xl group text-sm md:text-base">
              Request a Quote
              <ArrowRight className="inline ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
            <Link to="/catalogue" className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-blue-600 shadow-xl text-sm md:text-base">
              Download Catalogue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
