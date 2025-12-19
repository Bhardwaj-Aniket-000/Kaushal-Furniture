import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Filter, Package } from "lucide-react";
import { db } from "../config/firebase";
import { collection, onSnapshot } from "firebase/firestore";

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(true);

  // Real-time products listener
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        console.log("Products fetched:", data.length);
        setProducts(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Real-time categories listener
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "categories"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        console.log("Categories fetched:", data.length);
        setCategories(data);
      },
      (error) => {
        console.error("Error fetching categories:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === "newest") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "popular") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section
        className="text-white py-20 md:py-24"
        style={{
          background: `linear-gradient(to right, var(--color-primary), var(--color-dark))`,
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl opacity-90">
            Explore our comprehensive range of educational furniture and
            equipment
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 md:py-4">
          {/* Desktop: Horizontal Layout */}
          <div className="hidden lg:flex items-center gap-4 mb-3">
            {/* Search Bar */}
            <div className="relative w-80">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 flex-1">
              <Filter className="text-gray-400 shrink-0" size={18} />
              <div className="flex-1 overflow-x-auto scrollbar-hide">
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all shadow-md"
                    style={{
                      backgroundColor:
                        selectedCategory === "All"
                          ? "var(--color-primary)"
                          : "#f3f4f6",
                      color: selectedCategory === "All" ? "white" : "#374151",
                    }}
                    onMouseEnter={(e) => {
                      if (selectedCategory !== "All") {
                        e.currentTarget.style.backgroundColor = "#e5e7eb";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedCategory !== "All") {
                        e.currentTarget.style.backgroundColor = "#f3f4f6";
                      }
                    }}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name)}
                      className="px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all shadow-md"
                      style={{
                        backgroundColor:
                          selectedCategory === cat.name
                            ? "var(--color-primary)"
                            : "#f3f4f6",
                        color:
                          selectedCategory === cat.name ? "white" : "#374151",
                      }}
                      onMouseEnter={(e) => {
                        if (selectedCategory !== cat.name) {
                          e.currentTarget.style.backgroundColor = "#e5e7eb";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedCategory !== cat.name) {
                          e.currentTarget.style.backgroundColor = "#f3f4f6";
                        }
                      }}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-48">
              <span className="text-sm text-gray-600 shrink-0">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 px-3 py-2.5 text-sm border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none appearance-none bg-white"
              >
                <option value="newest">Newest First</option>
                <option value="popular">Popular</option>
              </select>
            </div>
          </div>

          {/* Mobile: Vertical Layout */}
          <div className="lg:hidden">
            {/* Search Bar */}
            <div className="relative mb-3">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 mb-3">
              <Filter className="text-gray-400 shrink-0" size={18} />
              <div className="flex-1 overflow-x-auto scrollbar-hide">
                <div className="flex gap-2 pb-1">
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition-all shadow-md"
                    style={{
                      backgroundColor:
                        selectedCategory === "All"
                          ? "var(--color-primary)"
                          : "#f3f4f6",
                      color: selectedCategory === "All" ? "white" : "#374151",
                    }}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.name)}
                      className="px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition-all shadow-md"
                      style={{
                        backgroundColor:
                          selectedCategory === cat.name
                            ? "var(--color-primary)"
                            : "#f3f4f6",
                        color:
                          selectedCategory === cat.name ? "white" : "#374151",
                      }}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600 shrink-0">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none appearance-none bg-white"
              >
                <option value="newest">Newest First</option>
                <option value="popular">Popular</option>
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedCategory !== "All" || searchTerm) && (
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <span className="text-xs md:text-sm text-gray-600">Active:</span>
              {selectedCategory !== "All" && (
                <span className="badge-info text-xs">
                  {selectedCategory}
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="ml-1.5 hover:text-blue-800 font-bold"
                  >
                    ×
                  </button>
                </span>
              )}
              {searchTerm && (
                <span className="badge-info text-xs">
                  "{searchTerm.substring(0, 15)}
                  {searchTerm.length > 15 ? "..." : ""}"
                  <button
                    onClick={() => setSearchTerm("")}
                    className="ml-1.5 hover:text-blue-800 font-bold"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchTerm("");
                }}
                className="text-xs md:text-sm text-blue-600 hover:underline font-medium"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <p className="text-gray-600">
              Showing{" "}
              <span className="font-semibold">{filteredProducts.length}</span>{" "}
              products
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <Package className="mx-auto text-gray-400 mb-4" size={64} />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {products.length === 0
                  ? "No products available yet"
                  : "No products found"}
              </h3>
              <p className="text-gray-600 mb-6">
                {products.length === 0
                  ? "Products will be added soon. Please check back later or contact us for inquiries."
                  : "Try adjusting your filters or search terms"}
              </p>
              {products.length > 0 && (
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchTerm("");
                  }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              )}
              {products.length === 0 && (
                <Link to="/contact" className="btn-primary">
                  Contact Us
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="card overflow-hidden">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 right-3 badge-info">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-500 mb-1">
                      {product.productCode}
                    </p>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {product.shortDescription}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-blue-600 font-semibold">
                        Request Quote
                      </span>
                      <span
                        className={`badge ${
                          product.stockStatus === "In Stock"
                            ? "badge-success"
                            : product.stockStatus === "Out of Stock"
                            ? "badge-danger"
                            : "badge-warning"
                        }`}
                      >
                        {product.stockStatus}
                      </span>
                    </div>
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
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us for custom furniture solutions tailored to your needs
          </p>
          <Link to="/contact" className="btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Products;
