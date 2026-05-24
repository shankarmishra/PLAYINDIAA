import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

interface User {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  role: string;
  status: string;
  createdAt: string;
  location?: any;
  preferences?: any;
  roleData?: any; // Coach, Store, or Delivery profile data
  documents?: any; // Documents from role-specific profile
  verification?: any; // Verification data
}

const AdminApprovals = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'coach' | 'seller' | 'delivery'>('coach');
  const [coaches, setCoaches] = useState<User[]>([]);
  const [stores, setStores] = useState<User[]>([]);
  const [deliveries, setDeliveries] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [processing, setProcessing] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
    const adminData = typeof window !== 'undefined' ? localStorage.getItem('admin') : null;

    if (!adminToken || !adminData) {
      router.push('/admin/login');
      return;
    }

    try {
      setAdminInfo(JSON.parse(adminData));
    } catch (e) {
      console.error('Error parsing admin data:', e);
    }

    // Fetch pending users on mount
    fetchPendingUsers();

    // Auto-refresh every 30 seconds to show new registrations
    const refreshInterval = setInterval(() => {
      fetchPendingUsers();
    }, 30000);

    return () => clearInterval(refreshInterval);
  }, [router]);

  const fetchPendingUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      // Helper function to safely parse JSON response
      const parseResponse = async (response: Response) => {
        // Handle non-OK responses gracefully
        if (!response.ok) {
          // Try to parse error message
          try {
            // Safely get content type - handle cases where headers might be undefined
            const contentType = response.headers?.get?.('content-type') || null;
            if (contentType && contentType.includes('application/json')) {
              const errorData = await response.json();
              const errorMessage = errorData.message || errorData.error || `HTTP error! status: ${response.status}`;
              
              // Handle rate limiting (429) gracefully
              if (response.status === 429) {
                console.warn('Rate limited:', errorMessage);
                return { data: { users: [] }, success: false, message: 'Too many requests, please try again later.' };
              }
              
              // Handle permission errors gracefully
              if (response.status === 403 || errorMessage.includes('permission') || errorMessage.includes('Access denied')) {
                console.warn('Permission error:', errorMessage);
                // Return empty data instead of throwing
                return { data: { users: [] }, success: false, message: errorMessage };
              }
              
              // For other errors, throw but with better message
              throw new Error(errorMessage);
            } else {
              const text = await response.text();
              throw new Error(text || `HTTP error! status: ${response.status}`);
            }
          } catch (parseError: any) {
            // If we can't parse the error, throw a generic one
            throw new Error(parseError.message || `Request failed with status ${response.status}`);
          }
        }
        
        // Parse successful response
        // Read as text first, then parse as JSON (response body can only be read once)
        try {
          const text = await response.text();
          
          // Try to parse as JSON
          if (text) {
            try {
              return JSON.parse(text);
            } catch (parseError) {
              // If it's not valid JSON, return a structured response
              return { 
                data: { message: text }, 
                success: response.status >= 200 && response.status < 300 
              };
            }
          } else {
            // Empty response
            return { data: {}, success: true };
          }
        } catch (readError: any) {
          // If we can't read the response, return empty success response
          console.warn('Could not read response body:', readError.message);
          return { data: {}, success: true };
        }
      };

      // Helper to fetch with delay and retry logic to avoid rate limiting
      const fetchWithDelay = async (url: string, delay: number, retries = 2): Promise<Response> => {
        await new Promise(resolve => setTimeout(resolve, delay));
        
        for (let i = 0; i <= retries; i++) {
          try {
            const response = await fetch(url, {
              headers: { 'Authorization': `Bearer ${adminToken}` }
            });
            
            // If rate limited, wait longer and retry
            if (response.status === 429 && i < retries) {
              const retryAfter = parseInt(response.headers.get('Retry-After') || '5', 10);
              console.warn(`Rate limited, waiting ${retryAfter * (i + 1)}s before retry ${i + 1}/${retries}`);
              await new Promise(resolve => setTimeout(resolve, retryAfter * 1000 * (i + 1)));
              continue;
            }
            
            return response;
          } catch (err) {
            if (i === retries) {
              console.error(`Error fetching ${url} after ${retries} retries:`, err);
              return { ok: false, status: 500, json: async () => ({ data: { users: [] }, success: false }), headers: new Headers() } as Response;
            }
            // Wait before retry
            await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
          }
        }
        
        return { ok: false, status: 500, json: async () => ({ data: { users: [] }, success: false }), headers: new Headers() } as Response;
      };

      // Fetch all pending users - use a single request with proper filtering to avoid rate limiting
      // Only fetch once and filter by role on the client side
      const allPendingRes = await fetchWithDelay(`${backendUrl}/api/users?status=pending&limit=1000`, 0);
      
      // Use empty responses for role-specific queries (we'll filter from allPendingRes instead)
      // Create proper mock Response objects with headers that return success
      const mockHeaders = new Headers();
      mockHeaders.set('content-type', 'application/json');
      const coachesRes = { 
        ok: true, 
        status: 200,
        headers: mockHeaders,
        json: async () => ({ data: { users: [] }, success: true }),
        text: async () => JSON.stringify({ data: { users: [] }, success: true })
      } as Response;
      const storesRes1 = { 
        ok: true, 
        status: 200,
        headers: mockHeaders,
        json: async () => ({ data: { users: [] }, success: true }),
        text: async () => JSON.stringify({ data: { users: [] }, success: true })
      } as Response;
      const deliveryRes = { 
        ok: true, 
        status: 200,
        headers: mockHeaders,
        json: async () => ({ data: { users: [] }, success: true }),
        text: async () => JSON.stringify({ data: { users: [] }, success: true })
      } as Response;

      // Helper function to safely extract users array from response
      const extractUsers = (data: any): any[] => {
        if (!data) return [];
        if (Array.isArray(data)) return data;
        if (data.data) {
          if (Array.isArray(data.data)) return data.data;
          if (data.data.users && Array.isArray(data.data.users)) return data.data.users;
        }
        if (data.users && Array.isArray(data.users)) return data.users;
        return [];
      };

      // Parse responses with error handling
      let coachesData, storesData1, deliveryData, allPendingData;
      
      try {
        allPendingData = await parseResponse(allPendingRes as Response);
      } catch (err: any) {
        console.error('Error parsing all pending data:', err);
        allPendingData = { data: { users: [] }, success: false };
      }

      try {
        coachesData = await parseResponse(coachesRes as Response);
      } catch (err: any) {
        console.error('Error parsing coaches data:', err);
        coachesData = { data: { users: [] }, success: false };
      }

      try {
        storesData1 = await parseResponse(storesRes1 as Response);
      } catch (err: any) {
        console.error('Error parsing stores data (seller):', err);
        storesData1 = { data: { users: [] }, success: false };
      }

      try {
        deliveryData = await parseResponse(deliveryRes as Response);
      } catch (err: any) {
        console.error('Error parsing delivery data:', err);
        deliveryData = { data: { users: [] }, success: false };
      }
      
      // Check if we got permission errors
      const hasPermissionError = 
        (coachesData.message && coachesData.message.includes('permission')) ||
        (storesData1.message && storesData1.message.includes('permission')) ||
        (deliveryData.message && deliveryData.message.includes('permission')) ||
        (allPendingData.message && allPendingData.message.includes('permission'));
      
      if (hasPermissionError) {
        setError('You do not have permission to view user data. Please contact your administrator.');
      }

      // Extract users from all pending first (most reliable)
      const allPending = extractUsers(allPendingData.data || allPendingData);
      
      // Extract from role-specific queries
      let coaches = extractUsers(coachesData.data || coachesData);
      let stores1 = extractUsers(storesData1.data || storesData1);
      let deliveries = extractUsers(deliveryData.data || deliveryData);

      // If allPending has data, use it as primary source and filter by role
      // This ensures we get all stores regardless of how they were registered
      if (allPending.length > 0) {
        coaches = allPending.filter((u: any) => u.role === 'coach');
        const storesFromPending = allPending.filter((u: any) => u.role === 'seller' || u.role === 'store');
        deliveries = allPending.filter((u: any) => u.role === 'delivery');
        
        // Combine stores from both sources and remove duplicates
        const allStoresArray = [...stores1, ...storesFromPending];
        const uniqueStores = allStoresArray.filter((store: any, index: number, self: any[]) => {
          const storeId = store._id?.toString() || store.id?.toString();
          return storeId && index === self.findIndex((s: any) => {
            const sId = s._id?.toString() || s.id?.toString();
            return sId === storeId;
          });
        });
        
        // Log for debugging
        console.log('Fetched stores:', {
          fromPending: storesFromPending.length,
          fromSellerQuery: stores1.length,
          unique: uniqueStores.length,
          allPending: allPending.length
        });
        
        // Use unique stores
        stores1 = uniqueStores;
      } else {
        // If allPending is empty, use role-specific queries
        // Still combine and deduplicate
        const allStoresArray = [...stores1];
        const uniqueStoresFromQuery = allStoresArray.filter((store: any, index: number, self: any[]) => {
          const storeId = store._id?.toString() || store.id?.toString();
          return storeId && index === self.findIndex((s: any) => {
            const sId = s._id?.toString() || s.id?.toString();
            return sId === storeId;
          });
        });
        stores1 = uniqueStoresFromQuery;
      }

      // Final stores array (use stores1 which now contains unique stores)
      const finalStores = stores1;

      // Fetch role-specific data for each user to get documents
      const fetchUserDetails = async (users: any[], role: string) => {
        const backendUrl = BACKEND_API_URL;
        const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
        
        return Promise.all(users.map(async (user: any) => {
          try {
            // First, fetch complete user data with location
            try {
              const userRes = await fetch(`${backendUrl}/api/users/${user._id}`, {
                headers: { 'Authorization': `Bearer ${adminToken}` }
              });
              if (userRes.ok) {
                const userData = await userRes.json();
                if (userData.success && userData.data) {
                  // Update user with complete data including location
                  user = { ...user, ...userData.data };
                }
              }
            } catch (err) {
              console.error(`Error fetching user data for ${user._id}:`, err);
            }

            // Fetch role-specific profile data by finding profile with userId
            try {
              let roleData = null;
              
              if (role === 'coach') {
                // Get all coaches and find one with matching userId
                const coachesRes = await fetch(`${backendUrl}/api/coaches`, {
                  headers: { 'Authorization': `Bearer ${adminToken}` }
                });
                if (coachesRes.ok) {
                  const coachesData = await coachesRes.json();
                  if (coachesData.success && coachesData.data && Array.isArray(coachesData.data)) {
                    roleData = coachesData.data.find((c: any) => {
                      const userId = c.userId?._id || c.userId || c.userId?.toString();
                      const userMatchId = user._id || user._id?.toString();
                      return userId && userMatchId && (userId.toString() === userMatchId.toString());
                    });
                  }
                }
              } else if (role === 'seller' || role === 'store') {
                // For admin, try to get store details directly using admin endpoint
                // First, try to find store by userId from pending stores or all stores
                let roleData = null;
                
                // Try admin endpoint for store details
                try {
                  // Get all stores (including pending) - try admin endpoint first
                  const adminStoresRes = await fetch(`${backendUrl}/api/admin/stores/pending`, {
                    headers: { 'Authorization': `Bearer ${adminToken}` }
                  });
                  
                  if (adminStoresRes.ok) {
                    const adminStoresData = await adminStoresRes.json();
                    if (adminStoresData.success && adminStoresData.data && Array.isArray(adminStoresData.data)) {
                      roleData = adminStoresData.data.find((s: any) => {
                        const userId = s.userId?._id || s.userId || s.userId?.toString();
                        const userMatchId = user._id || user._id?.toString();
                        return userId && userMatchId && (userId.toString() === userMatchId.toString());
                      });
                    }
                  }
                } catch (err) {
                  console.error('Error fetching from admin stores endpoint:', err);
                }
                
                // If not found in pending stores, try regular stores endpoint
                if (!roleData) {
                  const storesRes = await fetch(`${backendUrl}/api/stores`, {
                    headers: { 'Authorization': `Bearer ${adminToken}` }
                  });
                  if (storesRes.ok) {
                    const storesData = await storesRes.json();
                    if (storesData.success && storesData.data && Array.isArray(storesData.data)) {
                      roleData = storesData.data.find((s: any) => {
                        const userId = s.userId?._id || s.userId || s.userId?.toString();
                        const userMatchId = user._id || user._id?.toString();
                        return userId && userMatchId && (userId.toString() === userMatchId.toString());
                      });
                    }
                  }
                }
                
                // If we have a store ID, try to get full details with admin endpoint
                if (roleData && roleData._id) {
                  try {
                    const storeDetailsRes = await fetch(`${backendUrl}/api/admin/stores/${roleData._id}/details`, {
                      headers: { 'Authorization': `Bearer ${adminToken}` }
                    });
                    if (storeDetailsRes.ok) {
                      const storeDetailsData = await storeDetailsRes.json();
                      if (storeDetailsData.success && storeDetailsData.data && storeDetailsData.data.store) {
                        // Use the detailed store data which should include documents
                        roleData = storeDetailsData.data.store;
                      }
                    }
                  } catch (err) {
                    console.error('Error fetching store details:', err);
                  }
                }
                
                // Log store data for debugging
                if (roleData) {
                  console.log('Store roleData found:', {
                    storeId: roleData._id,
                    hasDocuments: !!roleData.documents,
                    documentsKeys: roleData.documents ? Object.keys(roleData.documents) : [],
                    documentsStructure: roleData.documents,
                    gstCertificate: roleData.documents?.gstCertificate,
                    shopLicense: roleData.documents?.shopLicense,
                    ownerID: roleData.documents?.ownerID,
                    additionalDocs: roleData.documents?.additionalDocs,
                    fullStoreData: roleData
                  });
                }
              } else if (role === 'delivery') {
                // For delivery, try to get from delivery profile endpoint
                // First try available delivery boys
                const deliveryRes = await fetch(`${backendUrl}/api/delivery/available`, {
                  headers: { 'Authorization': `Bearer ${adminToken}` }
                });
                if (deliveryRes.ok) {
                  const deliveryData = await deliveryRes.json();
                  if (deliveryData.success && deliveryData.data && Array.isArray(deliveryData.data)) {
                    roleData = deliveryData.data.find((d: any) => {
                      const userId = d.userId?._id || d.userId || d.userId?.toString();
                      const userMatchId = user._id || user._id?.toString();
                      return userId && userMatchId && (userId.toString() === userMatchId.toString());
                    });
                  }
                }
              }
              
              if (roleData) {
                user.roleData = roleData;
                // Extract documents from roleData - check multiple possible locations
                user.documents = roleData.documents || roleData.document || roleData.data?.documents || {};
                
                // For stores, ensure documents structure is properly extracted
                if ((role === 'seller' || role === 'store') && roleData.documents) {
                  user.documents = {
                    ...user.documents,
                    gstCertificate: roleData.documents.gstCertificate || user.documents.gstCertificate,
                    shopLicense: roleData.documents.shopLicense || user.documents.shopLicense,
                    ownerID: roleData.documents.ownerID || user.documents.ownerID,
                    additionalDocs: roleData.documents.additionalDocs || user.documents.additionalDocs || []
                  };
                }
                
                console.log(`Found roleData for user ${user._id}:`, {
                  role: role,
                  hasDocuments: !!user.documents,
                  documentKeys: Object.keys(user.documents || {}),
                  documentsStructure: user.documents,
                  gstCertificateFile: user.documents?.gstCertificate?.file,
                  shopLicenseFile: user.documents?.shopLicense?.file,
                  ownerIDFront: user.documents?.ownerID?.front,
                  additionalDocsCount: Array.isArray(user.documents?.additionalDocs) ? user.documents.additionalDocs.length : 0
                });
              } else {
                console.log(`No roleData found for user ${user._id} with role ${role}`);
              }
            } catch (err) {
              console.error(`Error fetching role data for user ${user._id}:`, err);
            }
          } catch (err) {
            console.error(`Error fetching details for user ${user._id}:`, err);
          }
          return user;
        }));
      };

      // Fetch details for all users
      const coachesWithDetails = await fetchUserDetails(coaches, 'coach');
      const storesWithDetails = await fetchUserDetails(finalStores, 'seller');
      const deliveriesWithDetails = await fetchUserDetails(deliveries, 'delivery');
      
      setCoaches(Array.isArray(coachesWithDetails) ? coachesWithDetails : []);
      setStores(Array.isArray(storesWithDetails) ? storesWithDetails : []);
      setDeliveries(Array.isArray(deliveriesWithDetails) ? deliveriesWithDetails : []);
      
      // Log for debugging
      console.log('Fetched pending users with details:', {
        coaches: coachesWithDetails.length,
        stores: storesWithDetails.length,
        deliveries: deliveriesWithDetails.length
      });
      
      setError(null);
    } catch (err: any) {
      console.error('Error fetching pending users:', err);
      setError(err.message || 'Failed to load pending approvals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateUserStatus = async (userId: string, status: 'active' | 'rejected') => {
    try {
      setProcessing(userId);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update user status');
      }

      // Optimistically update UI - remove user from appropriate list
      const allUsers = [...coaches, ...stores, ...deliveries];
      const userToUpdate = allUsers.find((u: any) => u._id === userId);
      
      if (userToUpdate) {
        if (userToUpdate.role === 'coach') {
          setCoaches(prevCoaches => prevCoaches.filter((u: any) => u._id !== userId));
        } else if (userToUpdate.role === 'seller' || userToUpdate.role === 'store') {
          setStores(prevStores => prevStores.filter((u: any) => u._id !== userId));
        } else if (userToUpdate.role === 'delivery') {
          setDeliveries(prevDeliveries => prevDeliveries.filter((u: any) => u._id !== userId));
        }
      }

      // Refresh the list to ensure consistency
      await fetchPendingUsers();
      
      // Show success message
      const message = `User ${status === 'active' ? 'approved' : 'rejected'} successfully!`;
      alert(message);
      
      // Optionally show a toast notification instead of alert
      if (typeof window !== 'undefined') {
        console.log(message);
      }
    } catch (err: any) {
      console.error('Error updating user status:', err);
      alert(err.message || 'Failed to update user status');
    } finally {
      setProcessing(null);
    }
  };

  const handleApprove = async (userId: string) => {
    if (!confirm('Are you sure you want to approve this user?')) {
      return;
    }

    try {
      setProcessing(userId);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      // Find the user to check their role
      const user = [...coaches, ...stores, ...deliveries].find((u: any) => u._id === userId);
      
      // For stores, use store-specific approval endpoint
      if (user && (user.role === 'seller' || user.role === 'store')) {
        // First, find the store ID
        let storeId = null;
        if (user.roleData && user.roleData._id) {
          storeId = user.roleData._id;
        } else {
          // Try to find store by userId
          const storesRes = await fetch(`${backendUrl}/api/stores`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
          });
          if (storesRes.ok) {
            const storesData = await storesRes.json();
            if (storesData.success && storesData.data && Array.isArray(storesData.data)) {
              const store = storesData.data.find((s: any) => {
                const sUserId = s.userId?._id || s.userId || s.userId?.toString();
                return sUserId && sUserId.toString() === userId;
              });
              if (store) {
                storeId = store._id;
              }
            }
          }
        }

        if (storeId) {
          // Use store approval endpoint
          const response = await fetch(`${backendUrl}/api/admin/stores/${storeId}/approve`, {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${adminToken}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ notes: 'Approved by admin' })
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to approve store');
          }

          // Optimistically update UI - remove user from pending list immediately
          setStores(prevStores => prevStores.filter((u: any) => u._id !== userId));
          
          // Refresh the full list to ensure consistency
          await fetchPendingUsers();
          
          alert('Store approved successfully!');
          setProcessing(null);
          return;
        }
      }

      // For other roles or if store not found, use generic user status update
      await updateUserStatus(userId, 'active');
      
      // Optimistically update UI based on role
      if (user) {
        if (user.role === 'coach') {
          setCoaches(prevCoaches => prevCoaches.filter((u: any) => u._id !== userId));
        } else if (user.role === 'delivery') {
          setDeliveries(prevDeliveries => prevDeliveries.filter((u: any) => u._id !== userId));
        }
      }
      
      setProcessing(null);
    } catch (err: any) {
      console.error('Error approving user:', err);
      alert(err.message || 'Failed to approve user');
      setProcessing(null);
    }
  };

  const handleReject = async (userId: string) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (!reason || reason.trim() === '') {
      alert('Rejection reason is required');
      return;
    }

    if (!confirm('Are you sure you want to reject this user?')) {
      return;
    }

    try {
      setProcessing(userId);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      // Find the user to check their role
      const user = [...coaches, ...stores, ...deliveries].find((u: any) => u._id === userId);
      
      // For stores, use store-specific rejection endpoint
      if (user && (user.role === 'seller' || user.role === 'store')) {
        // First, find the store ID
        let storeId = null;
        if (user.roleData && user.roleData._id) {
          storeId = user.roleData._id;
        } else {
          // Try to find store by userId
          const storesRes = await fetch(`${backendUrl}/api/stores`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
          });
          if (storesRes.ok) {
            const storesData = await storesRes.json();
            if (storesData.success && storesData.data && Array.isArray(storesData.data)) {
              const store = storesData.data.find((s: any) => {
                const sUserId = s.userId?._id || s.userId || s.userId?.toString();
                return sUserId && sUserId.toString() === userId;
              });
              if (store) {
                storeId = store._id;
              }
            }
          }
        }

        if (storeId) {
          // Use store rejection endpoint
          const response = await fetch(`${backendUrl}/api/admin/stores/${storeId}/reject`, {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${adminToken}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ reason: reason.trim(), notes: 'Rejected by admin' })
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to reject store');
          }

          // Optimistically update UI - remove user from pending list immediately
          setStores(prevStores => prevStores.filter((u: any) => u._id !== userId));
          
          // Refresh the full list to ensure consistency
          await fetchPendingUsers();
          
          alert('Store rejected successfully!');
          setProcessing(null);
          return;
        }
      }

      // For other roles or if store not found, use generic user status update
      await updateUserStatus(userId, 'rejected');
      
      // Optimistically update UI based on role
      if (user) {
        if (user.role === 'coach') {
          setCoaches(prevCoaches => prevCoaches.filter((u: any) => u._id !== userId));
        } else if (user.role === 'delivery') {
          setDeliveries(prevDeliveries => prevDeliveries.filter((u: any) => u._id !== userId));
        }
      }
      
      setProcessing(null);
    } catch (err: any) {
      console.error('Error rejecting user:', err);
      alert(err.message || 'Failed to reject user');
      setProcessing(null);
    }
  };

  const fetchUserFullDetails = async (user: User) => {
    try {
      setLoadingDetails(true);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      // Start with user data including any documents/roleData already fetched
      let userDetails = { 
        ...user,
        documents: user.documents || user.roleData?.documents || {},
        roleData: user.roleData || null
      };

      // Fetch user details with location
      const userRes = await fetch(`${backendUrl}/api/users/${user._id}`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });

      if (userRes.ok) {
        const userData = await userRes.json();
        if (userData.success && userData.data) {
          // Merge user data but preserve existing documents and roleData
          userDetails = { 
            ...userDetails, 
            ...userData.data,
            // Preserve documents if they exist
            documents: userDetails.documents && Object.keys(userDetails.documents).length > 0 
              ? userDetails.documents 
              : (userData.data.documents || {}),
            // Preserve roleData if it exists
            roleData: userDetails.roleData || userData.data.roleData || null
          };
          console.log('User details fetched:', {
            hasLocation: !!userDetails.location,
            location: userDetails.location,
            hasDocuments: !!userDetails.documents,
            documentKeys: Object.keys(userDetails.documents || {})
          });
        }
      }

      // Fetch role-specific data by finding profile with userId
      try {
        let roleData = null;
        
        if (user.role === 'coach') {
          // Try to get coach profile
          const coachesRes = await fetch(`${backendUrl}/api/coaches`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
          });
          if (coachesRes.ok) {
            const coachesData = await coachesRes.json();
            if (coachesData.success && coachesData.data && Array.isArray(coachesData.data)) {
              roleData = coachesData.data.find((c: any) => {
                const userId = c.userId?._id || c.userId || c.userId?.toString();
                const userMatchId = user._id || user._id?.toString();
                return userId && userMatchId && (userId.toString() === userMatchId.toString());
              });
            }
          }
        } else if (user.role === 'seller' || user.role === 'store') {
          // For stores, first try admin pending stores endpoint (includes all stores with status)
          try {
            const pendingStoresRes = await fetch(`${backendUrl}/api/admin/stores/pending`, {
              headers: { 'Authorization': `Bearer ${adminToken}` }
            });
            if (pendingStoresRes.ok) {
              const pendingStoresData = await pendingStoresRes.json();
              if (pendingStoresData.success && pendingStoresData.data && Array.isArray(pendingStoresData.data)) {
                roleData = pendingStoresData.data.find((s: any) => {
                  const userId = s.userId?._id || s.userId || s.userId?.toString();
                  const userMatchId = user._id || user._id?.toString();
                  return userId && userMatchId && (userId.toString() === userMatchId.toString());
                });
              }
            }
          } catch (err) {
            console.error('Error fetching pending stores:', err);
          }
          
          // If not found in pending stores, try getting all stores
          if (!roleData) {
            const storesRes = await fetch(`${backendUrl}/api/stores`, {
              headers: { 'Authorization': `Bearer ${adminToken}` }
            });
            if (storesRes.ok) {
              const storesData = await storesRes.json();
              if (storesData.success && storesData.data && Array.isArray(storesData.data)) {
                roleData = storesData.data.find((s: any) => {
                  const userId = s.userId?._id || s.userId || s.userId?.toString();
                  const userMatchId = user._id || user._id?.toString();
                  return userId && userMatchId && (userId.toString() === userMatchId.toString());
                });
              }
            }
          }
          
          // If not found, try to get from user's roleData if already loaded
          if (!roleData && user.roleData) {
            roleData = user.roleData;
          }
          
          // Log store data for debugging
          if (roleData) {
            console.log('Store roleData found in fetchUserFullDetails:', {
              storeId: roleData._id,
              hasDocuments: !!roleData.documents,
              documentsKeys: roleData.documents ? Object.keys(roleData.documents) : [],
              documentsStructure: roleData.documents,
              gstCertificate: roleData.documents?.gstCertificate,
              shopLicense: roleData.documents?.shopLicense,
              ownerID: roleData.documents?.ownerID
            });
          }
        } else if (user.role === 'delivery') {
          // Try available delivery endpoint
          const deliveryRes = await fetch(`${backendUrl}/api/delivery/available`, {
            headers: { 'Authorization': `Bearer ${adminToken}` }
          });
          if (deliveryRes.ok) {
            const deliveryData = await deliveryRes.json();
            if (deliveryData.success && deliveryData.data && Array.isArray(deliveryData.data)) {
              roleData = deliveryData.data.find((d: any) => {
                const userId = d.userId?._id || d.userId || d.userId?.toString();
                const userMatchId = user._id || user._id?.toString();
                return userId && userMatchId && (userId.toString() === userMatchId.toString());
              });
            }
          }
          
          // If not found, try to get from user's roleData if already loaded
          if (!roleData && user.roleData) {
            roleData = user.roleData;
          }
        }
        
        // If still no roleData, check if user already has it from initial fetch
        if (!roleData && user.roleData) {
          roleData = user.roleData;
        }
        
        if (roleData) {
          userDetails.roleData = roleData;
          
          // For stores, ALWAYS try to get full details with documents from admin endpoint
          if ((user.role === 'seller' || user.role === 'store')) {
            // First, ensure we have a store ID
            let storeId = roleData?._id;
            
            // If no store ID, try to find it from pending stores
            if (!storeId) {
              try {
                const pendingStoresRes = await fetch(`${backendUrl}/api/admin/stores/pending`, {
                  headers: { 'Authorization': `Bearer ${adminToken}` }
                });
                if (pendingStoresRes.ok) {
                  const pendingStoresData = await pendingStoresRes.json();
                  if (pendingStoresData.success && pendingStoresData.data && Array.isArray(pendingStoresData.data)) {
                    const foundStore = pendingStoresData.data.find((s: any) => {
                      const userId = s.userId?._id || s.userId || s.userId?.toString();
                      const userMatchId = user._id || user._id?.toString();
                      return userId && userMatchId && (userId.toString() === userMatchId.toString());
                    });
                    if (foundStore) {
                      storeId = foundStore._id;
                      roleData = foundStore;
                    }
                  }
                }
              } catch (err) {
                console.error('Error fetching pending stores for store ID:', err);
              }
            }
            
            // Now fetch full store details with documents
            if (storeId) {
              try {
                const storeDetailsRes = await fetch(`${backendUrl}/api/admin/stores/${storeId}/details`, {
                  headers: { 'Authorization': `Bearer ${adminToken}` }
                });
                if (storeDetailsRes.ok) {
                  const storeDetailsData = await storeDetailsRes.json();
                  console.log('Store details response from admin endpoint:', {
                    success: storeDetailsData.success,
                    hasData: !!storeDetailsData.data,
                    hasStore: !!storeDetailsData.data?.store,
                    hasDocuments: !!storeDetailsData.data?.documents,
                    storeDocuments: storeDetailsData.data?.store?.documents,
                    dataDocuments: storeDetailsData.data?.documents,
                    fullResponse: storeDetailsData
                  });
                  
                  if (storeDetailsData.success && storeDetailsData.data) {
                    // Update roleData with full store data
                    const fullStoreData = storeDetailsData.data.store || roleData;
                    roleData = fullStoreData;
                    userDetails.roleData = {
                      ...roleData,
                      data: storeDetailsData.data // Keep the full response structure
                    };
                    
                    // Extract documents from admin response - check multiple locations
                    // Priority: data.documents > store.documents > roleData.documents
                    if (storeDetailsData.data.documents && Object.keys(storeDetailsData.data.documents).length > 0) {
                      // Documents are in data.documents (explicitly returned by admin endpoint)
                      userDetails.documents = storeDetailsData.data.documents;
                      console.log('✓ Documents extracted from data.documents:', userDetails.documents);
                    } else if (fullStoreData.documents && Object.keys(fullStoreData.documents).length > 0) {
                      // Documents are in store.documents
                      userDetails.documents = fullStoreData.documents;
                      console.log('✓ Documents extracted from store.documents:', userDetails.documents);
                    } else if (roleData.documents && Object.keys(roleData.documents).length > 0) {
                      // Fallback to roleData.documents
                      userDetails.documents = roleData.documents;
                      console.log('✓ Documents extracted from roleData.documents:', userDetails.documents);
                    } else {
                      console.warn('⚠ No documents found in any location for store:', storeId);
                    }
                    
                    console.log('Final documents after admin fetch:', {
                      hasDocuments: !!userDetails.documents,
                      documentKeys: Object.keys(userDetails.documents || {}),
                      documents: userDetails.documents,
                      gstCertificate: userDetails.documents?.gstCertificate,
                      shopLicense: userDetails.documents?.shopLicense,
                      ownerID: userDetails.documents?.ownerID
                    });
                  }
                } else {
                  const errorText = await storeDetailsRes.text();
                  console.error('Store details fetch failed:', storeDetailsRes.status, errorText);
                }
              } catch (err) {
                console.error('Error fetching store details from admin endpoint:', err);
              }
            } else {
              console.warn('⚠ No store ID found for user:', user._id, 'role:', user.role);
            }
          }
          
          // Extract documents - merge from multiple possible locations
          const roleDocuments = roleData.documents || roleData.data?.documents || roleData.document || {};
          const userDocuments = userDetails.documents || user.documents || {};
          
          // Merge documents, prioritizing roleData documents
          userDetails.documents = {
            ...userDocuments,
            ...roleDocuments,
            // For store documents, ensure proper structure
            ...(roleData.documents?.gstCertificate && {
              gstCertificate: roleData.documents.gstCertificate
            }),
            ...(roleData.documents?.shopLicense && {
              shopLicense: roleData.documents.shopLicense
            }),
            ...(roleData.documents?.ownerID && {
              ownerID: roleData.documents.ownerID
            }),
            // Merge additionalDocs arrays
            additionalDocs: [
              ...(userDocuments.additionalDocs || []),
              ...(roleDocuments.additionalDocs || [])
            ].filter((doc, index, self) => 
              doc && self.findIndex(d => d === doc) === index
            )
          };
          
          // Log for debugging
          console.log('Role data found:', {
            role: user.role,
            hasRoleData: !!roleData,
            hasDocuments: !!userDetails.documents,
            documentKeys: Object.keys(userDetails.documents || {}),
            roleDataKeys: Object.keys(roleData),
            documentsStructure: userDetails.documents,
            gstCertificate: userDetails.documents?.gstCertificate,
            shopLicense: userDetails.documents?.shopLicense,
            ownerID: userDetails.documents?.ownerID,
            roleDataDocuments: roleData.documents,
            roleDataDataDocuments: roleData.data?.documents
          });
          
          // Also check if documents exist in nested structure
          if (!userDetails.documents || Object.keys(userDetails.documents).length === 0) {
            // Try to find documents in different nested structures
            if (roleData.documents) {
              userDetails.documents = roleData.documents;
            } else if (roleData.data?.documents) {
              userDetails.documents = roleData.data.documents;
            }
          }
        } else {
          // If no roleData found, try to use documents from user object
          if (user.documents) {
            userDetails.documents = user.documents;
          }
          console.log('No roleData found for user:', user._id, 'role:', user.role, 'user has documents:', !!user.documents);
        }
      } catch (err) {
        console.error('Error fetching role data:', err);
        // Fallback: use documents from user object if available
        if (user.documents) {
          userDetails.documents = user.documents;
        }
      }

      setSelectedUser(userDetails);
      setShowDetailsModal(true);
    } catch (err: any) {
      console.error('Error fetching user details:', err);
      alert('Failed to load user details: ' + (err.message || 'Unknown error'));
    } finally {
      setLoadingDetails(false);
    }
  };

  const getTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  const currentUsers = activeTab === 'coach' ? coaches : activeTab === 'seller' ? stores : deliveries;
  const counts = {
    coach: coaches.length,
    seller: stores.length,
    delivery: deliveries.length,
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Approvals — PlayIndia Admin</title>
        <meta name="description" content="Admin approval management for TeamUp India platform" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ approvals · queue</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Operator queue.</h1>
            <p className="mt-3 text-floodlight/70 text-base">Review and clear new coach, store and delivery registrations.</p>
          </div>
          <button
            onClick={fetchPendingUsers}
            disabled={loading}
            className="btn-ghost !py-2.5 !px-4 text-xs disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />
            </svg>
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-8 flex gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-5 py-4 text-sm text-floodlight">
            <svg viewBox="0 0 20 20" className="w-5 h-5 mt-0.5 flex-shrink-0 text-saffron" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM10 6v5M10 14v.01" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="font-display uppercase text-xs tracking-wider text-saffron mb-1">Network error</p>
              <p>{error}</p>
              {error.includes('permission') && (
                <p className="mt-2 text-xs text-muted">Ensure you’re signed in with an admin operator account.</p>
              )}
            </div>
            <button onClick={fetchPendingUsers} className="link-athletic text-saffron flex-shrink-0">Retry →</button>
          </div>
        )}

        {/* Approval Tabs */}
        <div className="card p-4 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-3 px-1">/ role queue</div>
          <div className="flex flex-wrap gap-3">
            {([
              { key: 'coach', label: 'Coaches', count: counts.coach },
              { key: 'seller', label: 'Stores', count: counts.seller },
              { key: 'delivery', label: 'Delivery', count: counts.delivery },
            ] as const).map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`px-5 py-3 rounded-full font-display text-sm uppercase tracking-wider transition-all flex items-center gap-3 ${
                    active
                      ? 'bg-lime text-base shadow-[0_0_30px_-6px_rgba(202,255,51,0.6)]'
                      : 'bg-surface border border-line text-floodlight hover:border-lime/40'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`tnum text-xs px-2 py-0.5 rounded-full ${
                    active ? 'bg-base/20 text-base' : 'bg-base text-lime border border-line'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-lime animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading queue…</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-line">
                  {[
                    activeTab === 'coach' ? 'Coach' : activeTab === 'seller' ? 'Store' : 'Delivery Partner',
                    'Contact', 'Location', 'Registered', 'Status', 'Actions'
                  ].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentUsers.length > 0 ? (
                  currentUsers.map((user) => (
                    <tr key={user._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="shrink-0 h-10 w-10 bg-surface-2 border border-line rounded-full flex items-center justify-center">
                            <span className="text-lime font-display text-base">{user.name.charAt(0).toUpperCase()}</span>
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-floodlight">{user.name}</div>
                            <div className="text-xs font-mono text-muted">{user.email || 'N/A'}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="text-sm text-floodlight">{user.mobile || 'N/A'}</div>
                        <div className="text-xs font-mono text-muted">{user.email || 'N/A'}</div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm text-floodlight">
                        {user.location?.city ? `${user.location.city}${user.location.state ? ', ' + user.location.state : ''}` :
                         user.location?.address ||
                         user.location?.state ||
                         user.roleData?.address?.city ? `${user.roleData.address.city}${user.roleData.address.state ? ', ' + user.roleData.address.state : ''}` :
                         'N/A'}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-xs font-mono text-muted">
                        {user.createdAt ? getTimeAgo(new Date(user.createdAt)) : 'N/A'}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border border-saffron/40 text-saffron bg-saffron/10">
                          <span className="w-1 h-1 rounded-full bg-current" />
                          Pending
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-sm">
                        <div className="flex flex-col gap-2 min-w-[170px]">
                          <button
                            onClick={() => fetchUserFullDetails(user)}
                            disabled={loadingDetails}
                            className="bg-surface-2 hover:bg-surface border border-line hover:border-lime/40 text-floodlight font-mono text-[11px] uppercase tracking-wider px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>{loadingDetails ? 'Loading…' : 'View Details'}</span>
                          </button>
                          {processing === user._id ? (
                            <span className="text-muted font-mono text-[11px] uppercase tracking-wider text-center py-2">Processing…</span>
                          ) : (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleApprove(user._id)}
                                className="flex-1 bg-lime hover:brightness-110 text-base font-display text-[11px] uppercase tracking-wider px-3 py-2 rounded-lg transition-all"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleReject(user._id)}
                                className="flex-1 bg-saffron/20 hover:bg-saffron/30 border border-saffron/40 text-saffron font-display text-[11px] uppercase tracking-wider px-3 py-2 rounded-lg transition-all"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-5 py-16 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="font-display text-lime text-5xl mb-4">00</div>
                        <p className="font-display text-floodlight text-xl uppercase mb-2 tracking-wide">
                          Queue clear
                        </p>
                        <p className="text-muted text-sm">
                          All {activeTab === 'coach' ? 'coaches' : activeTab === 'seller' ? 'stores' : 'delivery partners'} have been reviewed.
                        </p>
                        <button
                          onClick={fetchPendingUsers}
                          className="mt-5 btn-ghost !py-2 !px-4 text-xs"
                        >
                          Check again
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {showDetailsModal && selectedUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowDetailsModal(false)}>
          <div className="bg-surface border border-line rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto text-floodlight" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-base border-b border-line px-6 py-4 flex justify-between items-center rounded-t-2xl z-10">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">/ profile · operator review</div>
                <h2 className="display text-floodlight text-2xl mt-1">User dossier</h2>
              </div>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-muted hover:text-saffron transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6">
              {/* Basic Information */}
              <div className="mb-6">
                <h3 className="font-display text-floodlight text-lg mb-4 border-b border-line pb-2 uppercase tracking-wide">Basic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Name</p>
                    <p className="text-floodlight font-medium mt-1">{selectedUser.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Email</p>
                    <p className="text-floodlight font-medium mt-1">{selectedUser.email || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Mobile</p>
                    <p className="text-floodlight font-medium mt-1">{selectedUser.mobile}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Role</p>
                    <p className="text-floodlight font-medium mt-1">{getRoleLabel(selectedUser.role)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Status</p>
                    <span className="mt-1 px-2 py-1 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] rounded-full border border-saffron/40 text-saffron bg-saffron/10">
                      {selectedUser.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Registered On</p>
                    <p className="text-floodlight font-medium mt-1">
                      {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : 'N/A'}
                    </p>
                  </div>
                  {(selectedUser.location || selectedUser.roleData?.address) && (
                    <>
                      {selectedUser.location?.address && (
                        <div className="md:col-span-2">
                          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Full Address</p>
                          <p className="text-floodlight font-medium mt-1">{selectedUser.location.address}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">City</p>
                        <p className="text-floodlight font-medium mt-1">{selectedUser.location?.city || selectedUser.roleData?.address?.city || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">State</p>
                        <p className="text-floodlight font-medium mt-1">{selectedUser.location?.state || selectedUser.roleData?.address?.state || 'N/A'}</p>
                      </div>
                      {selectedUser.location?.coordinates && (
                        <div>
                          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Coordinates</p>
                          <p className="text-floodlight font-medium mt-1 text-xs">
                            {selectedUser.location.coordinates[1]?.toFixed(4)}, {selectedUser.location.coordinates[0]?.toFixed(4)}
                          </p>
                        </div>
                      )}
                      {selectedUser.roleData?.address?.pincode && (
                        <div>
                          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Pincode</p>
                          <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.address.pincode}</p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Role-Specific Information */}
              {selectedUser.roleData && (
                <div className="mb-6">
                  <h3 className="font-display text-floodlight text-lg mb-4 border-b border-line pb-2 uppercase tracking-wide">
                    {selectedUser.role === 'coach' ? 'Coach' : selectedUser.role === 'seller' || selectedUser.role === 'store' ? 'Store' : 'Delivery'} Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedUser.role === 'coach' && selectedUser.roleData && (
                      <>
                        {selectedUser.roleData.experience && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Experience</p>
                            <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.experience.years || 0} years</p>
                          </div>
                        )}
                        {selectedUser.roleData.sports && selectedUser.roleData.sports.length > 0 && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Sports</p>
                            <p className="text-floodlight font-medium mt-1">{Array.isArray(selectedUser.roleData.sports) ? selectedUser.roleData.sports.join(', ') : selectedUser.roleData.sports}</p>
                          </div>
                        )}
                        {selectedUser.roleData.specialization && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Specialization</p>
                            <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.specialization}</p>
                          </div>
                        )}
                        {selectedUser.roleData.coachingFees && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Coaching Fees</p>
                            <p className="text-floodlight font-medium mt-1">
                              {selectedUser.roleData.coachingFees.perSession ? `₹${selectedUser.roleData.coachingFees.perSession}/session` : ''}
                              {selectedUser.roleData.coachingFees.perMonth ? ` ₹${selectedUser.roleData.coachingFees.perMonth}/month` : ''}
                            </p>
                          </div>
                        )}
                      </>
                    )}
                    {(selectedUser.role === 'seller' || selectedUser.role === 'store') && selectedUser.roleData && (
                      <>
                        {selectedUser.roleData.storeName && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Store Name</p>
                            <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.storeName}</p>
                          </div>
                        )}
                        {selectedUser.roleData.ownerName && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Owner Name</p>
                            <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.ownerName}</p>
                          </div>
                        )}
                        {selectedUser.roleData.category && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Category</p>
                            <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.category}</p>
                          </div>
                        )}
                        {selectedUser.roleData.gst && selectedUser.roleData.gst.number && (
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">GST Number</p>
                            <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.gst.number}</p>
                          </div>
                        )}
                        {selectedUser.roleData.address && (
                          <div className="md:col-span-2">
                            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Address</p>
                            <p className="text-floodlight font-medium mt-1">
                              {selectedUser.roleData.address.street || ''} {selectedUser.roleData.address.city || ''} {selectedUser.roleData.address.state || ''} {selectedUser.roleData.address.pincode || ''}
                            </p>
                          </div>
                        )}
                      </>
                    )}
                    {selectedUser.role === 'delivery' && selectedUser.roleData && (
                      <>
                        {selectedUser.roleData.vehicle && (
                          <>
                            <div>
                              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Vehicle Type</p>
                              <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.vehicle.type || 'N/A'}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Vehicle Number</p>
                              <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.vehicle.number || 'N/A'}</p>
                            </div>
                            {selectedUser.roleData.vehicle.licenseNumber && (
                              <div>
                                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted">License Number</p>
                                <p className="text-floodlight font-medium mt-1">{selectedUser.roleData.vehicle.licenseNumber}</p>
                              </div>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Documents Section */}
              <div className="mb-6">
                <h3 className="font-display text-floodlight text-lg mb-4 border-b border-line pb-2 uppercase tracking-wide">Documents</h3>
                {(() => {
                  // Check if documents exist in multiple possible locations
                  const docs = selectedUser.documents || selectedUser.roleData?.documents || {};
                  
                  // Debug logging
                  const isStore = selectedUser.role === 'seller' || selectedUser.role === 'store';
                  
                  console.log('Checking documents for display:', {
                    hasSelectedUserDocuments: !!selectedUser.documents,
                    hasRoleDataDocuments: !!selectedUser.roleData?.documents,
                    hasRoleDataDataDocuments: !!selectedUser.roleData?.data?.documents,
                    isStore: isStore,
                    documentKeys: Object.keys(docs || {}),
                    documentsStructure: docs,
                    gstCertificate: docs.gstCertificate,
                    shopLicense: docs.shopLicense,
                    ownerID: docs.ownerID,
                    additionalDocs: docs.additionalDocs,
                    gstCertificateFile: docs.gstCertificate?.file || (typeof docs.gstCertificate === 'string' ? docs.gstCertificate : null),
                    shopLicenseFile: docs.shopLicense?.file || (typeof docs.shopLicense === 'string' ? docs.shopLicense : null),
                    ownerIDFront: docs.ownerID?.front || (typeof docs.ownerID === 'string' ? docs.ownerID : null)
                  });
                  
                  // Check for store documents specifically
                  const hasStoreDocuments = isStore && (
                    (docs.gstCertificate && (docs.gstCertificate.file || typeof docs.gstCertificate === 'string')) ||
                    (docs.shopLicense && (docs.shopLicense.file || typeof docs.shopLicense === 'string')) ||
                    (docs.ownerID && (docs.ownerID.front || docs.ownerID.back || typeof docs.ownerID === 'string')) ||
                    (Array.isArray(docs.additionalDocs) && docs.additionalDocs.length > 0)
                  );
                  
                  // Check for other role documents
                  const hasOtherDocuments = !isStore && (
                    docs.aadhaar || docs.pan || docs.drivingLicense || docs.vehicleRC || docs.insurance ||
                    (Array.isArray(docs.additionalDocs) && docs.additionalDocs.length > 0)
                  );
                  
                  const hasDocuments = hasStoreDocuments || hasOtherDocuments;
                  
                  return hasDocuments ? (
                    <div className="space-y-4">
                    {/* Aadhaar Documents */}
                    {(() => {
                      const docs = selectedUser.documents || selectedUser.roleData?.documents || {};
                      const aadhaar = docs.aadhaar;
                      return aadhaar && (aadhaar.front || aadhaar.back) && (
                        <div className="bg-base border border-line p-4 rounded-lg">
                          <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Aadhaar Card</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {aadhaar.front && (
                              <div>
                                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Front</p>
                                <a href={aadhaar.front} target="_blank" rel="noopener noreferrer" className="block">
                                  <img src={aadhaar.front} alt="Aadhaar Front" className="w-full h-48 object-cover rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                                </a>
                              </div>
                            )}
                            {aadhaar.back && (
                              <div>
                                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Back</p>
                                <a href={aadhaar.back} target="_blank" rel="noopener noreferrer" className="block">
                                  <img src={aadhaar.back} alt="Aadhaar Back" className="w-full h-48 object-cover rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                                </a>
                              </div>
                            )}
                          </div>
                          {aadhaar.verified !== undefined && (
                            <p className="text-sm mt-2">
                              <span className="font-semibold">Verified:</span> 
                              <span className={aadhaar.verified ? 'text-lime font-bold ml-1' : 'text-saffron font-bold ml-1'}>
                                {aadhaar.verified ? 'Yes ✓' : 'No ✗'}
                              </span>
                            </p>
                          )}
                        </div>
                      );
                    })()}

                    {/* PAN Document */}
                    {(() => {
                      const docs = selectedUser.documents || selectedUser.roleData?.documents || {};
                      const pan = docs.pan;
                      return pan && pan.file && (
                        <div className="bg-base border border-line p-4 rounded-lg">
                          <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">PAN Card</h4>
                          <a href={pan.file} target="_blank" rel="noopener noreferrer" className="block">
                            <img src={pan.file} alt="PAN Card" className="w-full max-w-md h-64 object-contain rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer bg-surface-2" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                          </a>
                          {pan.verified !== undefined && (
                            <p className="text-sm mt-2">
                              <span className="font-semibold">Verified:</span> 
                              <span className={pan.verified ? 'text-lime font-bold ml-1' : 'text-saffron font-bold ml-1'}>
                                {pan.verified ? 'Yes ✓' : 'No ✗'}
                              </span>
                            </p>
                          )}
                        </div>
                      );
                    })()}

                    {/* Store Documents */}
                    {(() => {
                      const isStore = selectedUser.role === 'seller' || selectedUser.role === 'store';
                      
                      // Try multiple locations for documents in priority order
                      let docs: any = {};
                      
                      // Priority 1: selectedUser.documents (from admin endpoint fetch)
                      if (selectedUser.documents && Object.keys(selectedUser.documents).length > 0) {
                        docs = selectedUser.documents;
                      }
                      // Priority 2: roleData.data.documents (from admin endpoint response structure)
                      else if (selectedUser.roleData?.data?.documents && Object.keys(selectedUser.roleData.data.documents).length > 0) {
                        docs = selectedUser.roleData.data.documents;
                      }
                      // Priority 3: roleData.documents (from store endpoint)
                      else if (selectedUser.roleData?.documents && Object.keys(selectedUser.roleData.documents).length > 0) {
                        docs = selectedUser.roleData.documents;
                      }
                      // Priority 4: roleData.data.store.documents
                      else if (selectedUser.roleData?.data?.store?.documents && Object.keys(selectedUser.roleData.data.store.documents).length > 0) {
                        docs = selectedUser.roleData.data.store.documents;
                      }
                      
                      console.log('Rendering store documents:', {
                        isStore: isStore,
                        userId: selectedUser._id,
                        hasSelectedUserDocuments: !!selectedUser.documents,
                        selectedUserDocuments: selectedUser.documents,
                        selectedUserDocumentsKeys: selectedUser.documents ? Object.keys(selectedUser.documents) : [],
                        hasRoleData: !!selectedUser.roleData,
                        hasRoleDataDocuments: !!selectedUser.roleData?.documents,
                        roleDataDocuments: selectedUser.roleData?.documents,
                        roleDataDocumentsKeys: selectedUser.roleData?.documents ? Object.keys(selectedUser.roleData.documents) : [],
                        hasRoleDataData: !!selectedUser.roleData?.data,
                        hasRoleDataDataDocuments: !!selectedUser.roleData?.data?.documents,
                        roleDataDataDocuments: selectedUser.roleData?.data?.documents,
                        roleDataDataDocumentsKeys: selectedUser.roleData?.data?.documents ? Object.keys(selectedUser.roleData.data.documents) : [],
                        hasRoleDataDataStore: !!selectedUser.roleData?.data?.store,
                        hasRoleDataDataStoreDocuments: !!selectedUser.roleData?.data?.store?.documents,
                        finalDocs: docs,
                        finalDocsKeys: Object.keys(docs),
                        gstCertificate: docs.gstCertificate,
                        shopLicense: docs.shopLicense,
                        ownerID: docs.ownerID,
                        additionalDocs: docs.additionalDocs,
                        fullSelectedUser: JSON.stringify(selectedUser, null, 2),
                        fullRoleData: JSON.stringify(selectedUser.roleData, null, 2)
                      });
                      
                      // Helper function to get file URL from document (handles both object and string formats)
                      const getFileUrl = (doc: any): string | null => {
                        if (!doc) return null;
                        if (typeof doc === 'string') return doc;
                        if (doc.file) return doc.file;
                        if (doc.url) return doc.url;
                        return null;
                      };
                      
                      const gstCertUrl = getFileUrl(docs.gstCertificate);
                      const shopLicenseUrl = getFileUrl(docs.shopLicense);
                      const ownerIDFront = docs.ownerID?.front || (typeof docs.ownerID === 'string' ? docs.ownerID : null);
                      const ownerIDBack = docs.ownerID?.back || null;
                      
                      return isStore && (
                        <>
                          {gstCertUrl && (
                            <div className="bg-base border border-line p-4 rounded-lg">
                              <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">GST Certificate</h4>
                              <a href={gstCertUrl} target="_blank" rel="noopener noreferrer" className="block">
                                <img src={gstCertUrl} alt="GST Certificate" className="w-full max-w-md h-64 object-contain rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer bg-surface-2" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                              </a>
                            </div>
                          )}
                          {shopLicenseUrl && (
                            <div className="bg-base border border-line p-4 rounded-lg">
                              <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Shop License</h4>
                              <a href={shopLicenseUrl} target="_blank" rel="noopener noreferrer" className="block">
                                <img src={shopLicenseUrl} alt="Shop License" className="w-full max-w-md h-64 object-contain rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer bg-surface-2" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                              </a>
                            </div>
                          )}
                          {(ownerIDFront || ownerIDBack) && (
                            <div className="bg-base border border-line p-4 rounded-lg">
                              <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Owner ID</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {ownerIDFront && (
                                  <div>
                                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Front</p>
                                    <a href={ownerIDFront} target="_blank" rel="noopener noreferrer" className="block">
                                      <img src={ownerIDFront} alt="Owner ID Front" className="w-full h-48 object-cover rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                                    </a>
                                  </div>
                                )}
                                {ownerIDBack && (
                                  <div>
                                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Back</p>
                                    <a href={ownerIDBack} target="_blank" rel="noopener noreferrer" className="block">
                                      <img src={ownerIDBack} alt="Owner ID Back" className="w-full h-48 object-cover rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                                    </a>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                          {/* Additional Documents (Bank Passbook, Store Photo, etc.) */}
                          {docs.additionalDocs && Array.isArray(docs.additionalDocs) && docs.additionalDocs.length > 0 && (
                            <div className="bg-base border border-line p-4 rounded-lg">
                              <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Additional Documents</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {docs.additionalDocs.map((docUrl: string, index: number) => (
                                  <div key={index}>
                                    <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Document {index + 1}</p>
                                    <a href={docUrl} target="_blank" rel="noopener noreferrer" className="block">
                                      <img src={docUrl} alt={`Additional Document ${index + 1}`} className="w-full h-48 object-contain rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer bg-surface-2" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                                    </a>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      );
                    })()}

                    {/* Delivery Documents */}
                    {(() => {
                      const docs = selectedUser.documents || selectedUser.roleData?.documents || {};
                      return selectedUser.role === 'delivery' && (
                        <>
                          {docs.drivingLicense && docs.drivingLicense.file && (
                            <div className="bg-base border border-line p-4 rounded-lg">
                              <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Driving License</h4>
                              <a href={docs.drivingLicense.file} target="_blank" rel="noopener noreferrer" className="block">
                                <img src={docs.drivingLicense.file} alt="Driving License" className="w-full max-w-md h-64 object-contain rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer bg-surface-2" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                              </a>
                              {docs.drivingLicense.number && (
                                <p className="text-sm mt-2">
                                  <span className="font-semibold">License Number:</span> {docs.drivingLicense.number}
                                </p>
                              )}
                            </div>
                          )}
                          {docs.vehicleRC && docs.vehicleRC.file && (
                            <div className="bg-base border border-line p-4 rounded-lg">
                              <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Vehicle RC</h4>
                              <a href={docs.vehicleRC.file} target="_blank" rel="noopener noreferrer" className="block">
                                <img src={docs.vehicleRC.file} alt="Vehicle RC" className="w-full max-w-md h-64 object-contain rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer bg-surface-2" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                              </a>
                            </div>
                          )}
                          {docs.insurance && docs.insurance.file && (
                            <div className="bg-base border border-line p-4 rounded-lg">
                              <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Insurance</h4>
                              <a href={docs.insurance.file} target="_blank" rel="noopener noreferrer" className="block">
                                <img src={docs.insurance.file} alt="Insurance" className="w-full max-w-md h-64 object-contain rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer bg-surface-2" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                              </a>
                            </div>
                          )}
                        </>
                      );
                    })()}

                    {/* Additional Documents */}
                    {(() => {
                      const docs = selectedUser.documents || selectedUser.roleData?.documents || {};
                      return docs.additionalDocs && Array.isArray(docs.additionalDocs) && docs.additionalDocs.length > 0 && (
                        <div className="bg-base border border-line p-4 rounded-lg">
                          <h4 className="font-display text-floodlight mb-3 uppercase text-sm tracking-wide">Additional Documents</h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {docs.additionalDocs.map((doc: string, index: number) => (
                              <a key={index} href={doc} target="_blank" rel="noopener noreferrer" className="block">
                                <img src={doc} alt={`Additional Doc ${index + 1}`} className="w-full h-32 object-cover rounded-lg border border-line hover:border-lime/60 transition-colors cursor-pointer" onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder-image.png'; }} />
                              </a>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                    </div>
                  ) : (
                    <div className="border border-saffron/40 bg-saffron/10 p-4 rounded-lg">
                      <p className="text-saffron font-display uppercase text-sm tracking-wider">No documents uploaded yet</p>
                      <p className="text-floodlight/70 text-sm mt-1">Documents will appear here once the user uploads them during registration.</p>
                    </div>
                  );
                })()}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-line">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="btn-ghost !py-2 !px-5 text-xs"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    handleReject(selectedUser._id);
                  }}
                  className="px-5 py-2 bg-saffron/20 hover:bg-saffron/30 border border-saffron/40 text-saffron font-display text-xs uppercase tracking-wider rounded-full transition-all"
                >
                  Reject
                </button>
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    handleApprove(selectedUser._id);
                  }}
                  className="btn-lime !py-2 !px-5 text-xs"
                >
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const getRoleLabel = (role: string) => {
  const labels: any = {
    user: 'Player',
    coach: 'Coach',
    seller: 'Store',
    store: 'Store',
    delivery: 'Delivery Partner',
    admin: 'Admin'
  };
  return labels[role] || role;
};

export default AdminApprovals;
