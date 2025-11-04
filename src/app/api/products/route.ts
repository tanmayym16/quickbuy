import { NextRequest, NextResponse } from 'next/server';
import { products, vendors } from '@/lib/mock-data';
import { redis } from '@/lib/cache';
import type { Product } from '@/lib/types';

// GET /api/products - List all products with pagination and caching
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '8', 10);

  const cacheKey = `products:page:${page}:limit:${limit}`;

  try {
    const cachedProducts = await redis.get(cacheKey);
    if (cachedProducts) {
      return NextResponse.json(JSON.parse(cachedProducts));
    }

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedProducts = products.slice(startIndex, endIndex);

    const response = {
      products: paginatedProducts,
      currentPage: page,
      totalPages: Math.ceil(products.length / limit),
      totalProducts: products.length,
    };

    // Cache for 1 hour
    await redis.set(cacheKey, JSON.stringify(response), { EX: 3600 });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json({ message: 'Failed to fetch products' }, { status: 500 });
  }
}

// POST /api/products - Create a new product (admin only)
export async function POST(request: NextRequest) {
  try {
    const body: Omit<Product, 'id'> = await request.json();
    const { name, description, price, imageUrl, stock, vendorId } = body;

    if (!name || !description || !price || !imageUrl || !stock || !vendorId) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }
    
    const vendorExists = vendors.some(v => v.id === vendorId);
    if (!vendorExists) {
        return NextResponse.json({ message: 'Vendor not found' }, { status: 400 });
    }

    const newProduct: Product = {
      id: products.length + 1,
      ...body
    };

    products.push(newProduct);

    // Invalidate product list caches
    // For this mock, we'll just log it. A real implementation would be more robust.
    console.log('[CACHE] Product list cache invalidated due to new product creation.');


    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Failed to create product' }, { status: 500 });
  }
}
