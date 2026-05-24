import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ApiService } from '../../utils/api';
import StoreLayout from '../../components/StoreLayout';
import StoreErrorDisplay from '../../components/StoreErrorDisplay';

interface Product {
  _id: string;
  name: string;
  description?: string;
  price: {
    original: number;
    selling: number;
  };
  category: string;
  images?: string[];
  inventory: {
    quantity: number;
    lowStockThreshold?: number;
  };
  availability: {
    isActive: boolean;
  };
  ratings?: {
    average: number;
    count: number;
  };
}

const StoreProducts = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [error, setError] = useState<string | null>(null);

  const categories = [
    { value: 'all', label: 'All', icon: '🏷️' },
    { value: 'cricket', label: 'Cricket', icon: '🏏' },
    { value: 'football', label: 'Football', icon: '⚽' },
    { value: 'badminton', label: 'Badminton', icon: '🏸' },
    { value: 'tennis', label: 'Tennis', icon: '🎾' },
    { value: 'gym', label: 'Gym', icon: '💪' },
    { value: 'yoga', label: 'Yoga', icon: '🧘' },
    { value: 'sports-wear', label: 'Sports Wear', icon: '👕' },
    { value: 'accessories', label: 'Accessories', icon: '🎒' },
  ];

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      loadStoreAndProducts();
    }
  }, []);

  useEffect(() => {
    if (storeId) {
      loadProducts(storeId);
    }
  }, [selectedCategory, searchQuery, storeId]);

  const loadStoreAndProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Check authentication
      const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
      if (!token) {
        router.push('/login');
        return;
      }

      // First check if user is a store/seller
      try {
        const userResponse: any = await ApiService.auth.me();
        if (userResponse.data?.success) {
          const userData = userResponse.data.user;
          
          // Check if user is a seller/store
          if (userData.role !== 'seller' && userData.role !== 'store') {
            setError('You are not authorized to access store pages. Please login as a store owner.');
            setTimeout(() => router.push('/login'), 3000);
            return;
          }

          // Check if account is approved
          if (userData.status !== 'active') {
            setError('Your store account is pending approval. Please wait for admin approval.');
            setTimeout(() => router.push('/store/register'), 3000);
            return;
          }
        }
      } catch (userErr: any) {
        console.error('Error checking user:', userErr);
        if (userErr.response?.status === 401) {
          router.push('/login');
          return;
        }
      }

      // Get store profile first - handle "not found" silently
      let profileResponse: any;
      try {
        profileResponse = await ApiService.stores.getProfile();
      } catch (profileErr: any) {
        // Check if error should be suppressed
        if (profileErr.suppressLog) {
          // Don't log suppressed errors
        } else {
          // Only log non-suppressed errors
          const errorMessage = profileErr.response?.data?.message || profileErr.message || '';
          const isNotFound = profileErr.isNotFound || 
                            profileErr.response?.status === 404 || 
                            errorMessage.toLowerCase().includes('not found') ||
                            errorMessage.toLowerCase().includes('store profile not found') ||
                            errorMessage.toLowerCase().includes('store profile not found for current user');
          
          if (!isNotFound) {
            // Only log if it's not a "not found" error
            console.error('Error loading store profile:', profileErr);
          }
        }
        
        // Check for "not found" errors
        const errorMessage = profileErr.response?.data?.message || profileErr.message || '';
        const isNotFound = profileErr.isNotFound || 
                          profileErr.response?.status === 404 || 
                          errorMessage.toLowerCase().includes('not found') ||
                          errorMessage.toLowerCase().includes('store profile not found') ||
                          errorMessage.toLowerCase().includes('store profile not found for current user');
        
        // Only redirect if it's definitely a "not found" error
        if (isNotFound) {
          profileErr.isHandled = true;
          setLoading(false);
          // Immediate redirect without delay
          router.replace('/store/register');
          return;
        }
        
        // For other errors, show error message but don't redirect
        setError(profileErr.response?.data?.message || profileErr.message || 'Failed to load store profile. Please try again.');
        setLoading(false);
        return;
      }

      // Check if profile response is successful
      if (profileResponse?.data?.success) {
        const profileData = profileResponse.data.data;
        
        // Check if we have a store ID (could be in different places)
        const storeIdFromResponse = profileData?._id || profileData?.storeId || profileData?.id;
        
        if (storeIdFromResponse) {
          setStoreId(storeIdFromResponse);
          
          // Load products
          await loadProducts(storeIdFromResponse);
          setLoading(false);
          return; // Success, exit early
        } else {
          // Profile exists but no store ID - this shouldn't happen, but don't redirect
          console.warn('Store profile found but no store ID');
          setError('Store profile found but missing store ID. Please contact support.');
          setLoading(false);
          return;
        }
      } else {
        // Response was not successful, but not a 404 - don't redirect
        const errorMessage = profileResponse?.data?.message || 'Failed to load store profile';
        setError(errorMessage);
        setLoading(false);
        return;
      }
    } catch (err: any) {
      // Check if error was already handled
      if (err.isHandled) {
        return;
      }
      
      // Check if it's a "not found" error that wasn't caught earlier
      const errorMessage = err.response?.data?.message || err.message || '';
      const isNotFound = err.response?.status === 404 || 
                        err.isNotFound ||
                        errorMessage.toLowerCase().includes('not found') ||
                        errorMessage.toLowerCase().includes('store profile not found') ||
                        errorMessage.toLowerCase().includes('store profile not found for current user');
      
      if (isNotFound) {
        err.isHandled = true;
        setLoading(false);
        setTimeout(() => {
          router.replace('/store/register');
        }, 0);
        return;
      }
      
      // Only log non-not-found errors
      console.error('Unexpected error loading products:', err);
      setError(err.response?.data?.message || err.message || 'Failed to load products');
      setLoading(false);
    }
  };

  const loadProducts = async (id: string) => {
    try {
      const params: any = {
        includeInactive: 'true' // Store owners should see all products including inactive ones
      };
      if (selectedCategory !== 'all') {
        params.category = selectedCategory;
      }
      if (searchQuery) {
        params.search = searchQuery;
      }
      
      const response: any = await ApiService.stores.getProducts(id, params);
      if (response.data?.success) {
        setProducts(response.data.data || []);
      }
    } catch (err: any) {
      console.error('Error loading products:', err);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }
    
    try {
      await ApiService.stores.deleteProduct(productId);
      if (storeId) {
        await loadProducts(storeId);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to delete product');
    }
  };

  const handleToggleStatus = async (product: Product) => {
    try {
      await ApiService.stores.updateProduct(product._id, {
        availability: {
          isActive: !product.availability.isActive,
        },
      });
      if (storeId) {
        await loadProducts(storeId);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update product status');
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockProducts = products.filter(
    (p) => p.inventory.quantity <= (p.inventory.lowStockThreshold || 10)
  );

  if (loading) {
    return (
      <StoreLayout title="Store Products - TeamUp India" description="Manage your sports equipment products and inventory">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading products…</p>
          </div>
        </div>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout title="Store Products - TeamUp India" description="Manage your sports equipment products and inventory">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ store · products</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Catalog.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Build, edit, and toggle every product you ship from the shelf.
            </p>
          </div>
          <Link href="/store/products/add" className="btn-lime" style={{ background: 'var(--color-saffron)' }}>
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add product
          </Link>
        </div>

        {error && (
          <div className="mb-8">
            <StoreErrorDisplay
              error={error}
              onRetry={() => {
                setError(null);
                hasFetchedRef.current = false;
                loadStoreAndProducts();
              }}
            />
          </div>
        )}

        {/* Search + filters */}
        <div className="card p-5 lg:p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <svg viewBox="0 0 24 24" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Search products…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-base border border-line text-floodlight placeholder:text-muted text-sm focus:outline-none focus:border-saffron transition-colors"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto -mx-1 px-1">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] transition-colors border ${
                    selectedCategory === cat.value
                      ? 'bg-saffron text-base border-saffron'
                      : 'bg-base text-floodlight/80 border-line hover:border-saffron/60'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Low stock alert */}
        {lowStockProducts.length > 0 && (
          <div role="alert" className="mb-6 flex items-center gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-5 py-3 text-sm text-floodlight">
            <svg viewBox="0 0 20 20" className="w-5 h-5 flex-shrink-0 text-saffron" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="flex-1">
              <span className="font-display uppercase text-saffron tracking-wider text-xs mr-2">Low stock</span>
              {lowStockProducts.length} product{lowStockProducts.length > 1 ? 's' : ''} running low.
            </span>
            <Link href="/store/inventory" className="link-athletic text-saffron flex-shrink-0">
              View inventory →
            </Link>
          </div>
        )}

        {/* Section header */}
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ catalog</div>
            <h2 className="mt-1 font-display text-floodlight text-2xl">
              Your products <span className="text-muted">({filteredProducts.length})</span>
            </h2>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product) => (
              <div key={product._id} className="card overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] bg-base border-b border-line overflow-hidden">
                  {product.images && product.images.length > 0 ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center pitch-grid">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">No image</span>
                    </div>
                  )}
                  <span className={`absolute top-3 right-3 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border backdrop-blur-md ${
                    product.availability.isActive
                      ? 'border-lime/40 text-lime bg-lime/15'
                      : 'border-line text-muted bg-base/60'
                  }`}>
                    <span className="w-1 h-1 rounded-full bg-current" />
                    {product.availability.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-floodlight text-lg leading-tight">{product.name}</h3>
                  <p className="mt-2 text-sm text-floodlight/70 line-clamp-2 min-h-[2.5rem]">
                    {product.description || 'No description'}
                  </p>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display tnum text-saffron text-2xl">
                      ₹{product.price.selling.toLocaleString()}
                    </span>
                    {product.price.original > product.price.selling && (
                      <span className="font-mono text-xs text-muted line-through">
                        ₹{product.price.original.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-muted">
                    <span>Stock · {product.inventory.quantity}</span>
                    {product.ratings && (
                      <span className="text-floodlight/80">★ {product.ratings.average.toFixed(1)} · {product.ratings.count}</span>
                    )}
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    <button
                      onClick={() => router.push(`/store/products/edit/${product._id}`)}
                      className="px-3 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] border border-line text-floodlight hover:border-saffron hover:text-saffron transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleToggleStatus(product)}
                      className={`px-3 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] border transition-colors ${
                        product.availability.isActive
                          ? 'border-line text-floodlight hover:border-saffron hover:text-saffron'
                          : 'border-lime/50 text-lime hover:bg-lime/10'
                      }`}
                    >
                      {product.availability.isActive ? 'Pause' : 'Go live'}
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="px-3 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] border border-saffron/40 text-saffron hover:bg-saffron/10 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center">
            <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No products found</div>
            <p className="mt-2 text-floodlight/70 text-sm max-w-md mx-auto">
              {searchQuery || selectedCategory !== 'all'
                ? 'Try adjusting your search or filters.'
                : 'Start by adding your first product to your store.'}
            </p>
            <Link href="/store/products/add" className="mt-6 inline-flex btn-lime" style={{ background: 'var(--color-saffron)' }}>
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add product
            </Link>
          </div>
        )}
      </div>
    </StoreLayout>
  );
};

export default StoreProducts;
