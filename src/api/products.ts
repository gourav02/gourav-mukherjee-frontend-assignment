const API_BASE_URL = 'https://dummyjson.com';

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  thumbnail: string;
  images: string[];
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export const getProducts = async (
  limit: number = 30,
  skip: number = 0,
  sortBy?: string,
  order?: 'asc' | 'desc'
): Promise<ProductsResponse> => {
  try {
    let url = `${API_BASE_URL}/products?limit=${limit}&skip=${skip}`;
    
    if (sortBy && order) {
      url += `&sortBy=${sortBy}&order=${order}`;
    }
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch products');
    return await response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const searchProducts = async (
  query: string,
  limit: number = 30,
  skip: number = 0
): Promise<ProductsResponse> => {
  try {
    const url = `${API_BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to search products');
    return await response.json();
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

export const getProductById = async (id: number): Promise<Product> => {
  try {
    const url = `${API_BASE_URL}/products/${id}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch product');
    return await response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

export const getCategories = async (): Promise<Category[]> => {
  try {
    const url = `${API_BASE_URL}/products/categories`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return await response.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

export const getProductsByCategory = async (
  category: string,
  limit: number = 30,
  skip: number = 0
): Promise<ProductsResponse> => {
  try {
    const url = `${API_BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch products by category');
    return await response.json();
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
};
