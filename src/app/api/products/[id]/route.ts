import { NextResponse } from 'next/server';
import { products } from '@/lib/mock-data';
import { redis } from '@/lib/cache';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const cacheKey = `product:${id}`;

  try {
    const cachedProduct = await redis.get(cacheKey);
    if (cachedProduct) {
      return NextResponse.json(JSON.parse(cachedProduct));
    }

    const product = products.find(p => p.id === id);

    if (!product) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }
    
    await redis.set(cacheKey, JSON.stringify(product), { EX: 3600 }); // Cache for 1 hour

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ message: 'Failed to fetch product' }, { status: 500 });
  }
}
