import { useState, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import { CustomDropdown } from '../components/CustomDropdown';
import { getProducts, searchProducts, getCategories, getProductsByCategory } from '../api/products';
import type { Product, Category } from '../types';
import searchIcon from '../icons/search.svg';
import settingsIcon from '../icons/settings.svg';
import arrowIcon from '../icons/arrow.svg';

export const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('Price: Low to High');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const itemsPerPage = 8;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const skip = (currentPage - 1) * itemsPerPage;
        let data;

        if (searchQuery.trim()) {
          data = await searchProducts(searchQuery, itemsPerPage, skip);
        } 
        else if (selectedCategory !== 'All Categories') {
          const categorySlug = categories.find(c => c.name === selectedCategory)?.slug || selectedCategory.toLowerCase();
          data = await getProductsByCategory(categorySlug, 100, 0);
        } 
        else {
          let sortField = 'price';
          let order: 'asc' | 'desc' = 'asc';
          
          if (sortBy === 'Price: High to Low') {
            sortField = 'price';
            order = 'desc';
          } else if (sortBy === 'Newest') {
            sortField = 'id';
            order = 'desc';
          } else if (sortBy === 'Oldest') {
            sortField = 'id';
            order = 'asc';
          }
          
          data = await getProducts(itemsPerPage, skip, sortField, order);
        }

        const sortedProducts = [...data.products];
        if (selectedCategory !== 'All Categories' || searchQuery.trim()) {
          if (sortBy === 'Price: Low to High') {
            sortedProducts.sort((a, b) => a.price - b.price);
          } else if (sortBy === 'Price: High to Low') {
            sortedProducts.sort((a, b) => b.price - a.price);
          } else if (sortBy === 'Newest') {
            sortedProducts.sort((a, b) => b.id - a.id);
          } else if (sortBy === 'Oldest') {
            sortedProducts.sort((a, b) => a.id - b.id);
          }
        }

        const totalItems = selectedCategory !== 'All Categories' ? sortedProducts.length : data.total;
        const startIndex = (currentPage - 1) * itemsPerPage;
        const paginatedProducts = selectedCategory !== 'All Categories' 
          ? sortedProducts.slice(startIndex, startIndex + itemsPerPage)
          : sortedProducts;

        setProducts(paginatedProducts);
        setTotalProducts(totalItems);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, selectedCategory, sortBy, currentPage, categories]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    setSearchQuery('');
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Product Catalog</h1>
          <p className="text-gray-600 mt-1">Discover our wide selection of quality products</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <img 
                src={searchIcon} 
                alt="Search" 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <CustomDropdown
              value={selectedCategory}
              options={['All Categories', ...categories.map(c => c.name)]}
              onChange={handleCategoryChange}
              icon={settingsIcon}
            />

            <CustomDropdown
              value={sortBy}
              options={['Price: Low to High', 'Price: High to Low', 'Newest', 'Oldest']}
              onChange={handleSortChange}
            />
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {products.length} of {totalProducts} products
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-500">Loading products...</div>
          </div>
        ) : products.length === 0 ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-gray-500">No products found</div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-8">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <img src={arrowIcon} alt="Previous" className="w-4 h-4" />
                  Previous
                </button>
                
                <div className="flex gap-2">
                  {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage === 1) {
                      pageNum = i + 1;
                    } else if (currentPage === totalPages) {
                      pageNum = totalPages - 2 + i;
                    } else {
                      pageNum = currentPage - 1 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`min-w-[40px] h-[40px] rounded-lg font-medium transition-colors ${
                          currentPage === pageNum
                            ? 'bg-gray-900 text-white'
                            : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                  <img src={arrowIcon} alt="Next" className="w-4 h-4 rotate-180" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
