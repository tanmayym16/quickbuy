import { NextRequest, NextResponse } from 'next/server';
import { orders, products } from '@/lib/mock-data';
import type { Order } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ message: 'User not authenticated' }, { status: 401 });
    }

    const body: { items: { productId: number; quantity: number }[] } = await request.json();
    if (!body.items || body.items.length === 0) {
      return NextResponse.json({ message: 'Cart is empty' }, { status: 400 });
    }

    let total = 0;
    const orderItems = body.items.map(item => {
      const product = products.find(p => p.id === item.productId);
      if (!product) {
        throw new Error(`Product with ID ${item.productId} not found.`);
      }
      if (product.stock < item.quantity) {
        throw new Error(`Not enough stock for ${product.name}.`);
      }
      total += product.price * item.quantity;
      return { productId: item.productId, quantity: item.quantity, price: product.price };
    });

    // In a real app, you would decrease product stock here within a transaction
    
    const newOrder: Order = {
      id: orders.length + 1,
      userId: parseInt(userId),
      items: orderItems,
      total: parseFloat(total.toFixed(2)),
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to place order';
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}
