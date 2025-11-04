"use client";

import { useEffect, useState } from 'react';
import type { Product } from '@/lib/types';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingCart } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/products/${params.id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
        // Handle not found case, maybe redirect or show a message
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [params.id]);

  if (isLoading) {
    return (
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <div className="space-y-6">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-12 w-1/2" />
            </div>
        </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-headline font-bold">Product Not Found</h1>
        <p className="mt-4 text-muted-foreground">The product you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="bg-card p-8 rounded-lg shadow-lg">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="aspect-square relative rounded-lg overflow-hidden">
                <Image 
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>
            <div className="flex flex-col justify-center">
                <h1 className="text-4xl font-headline font-bold mb-4">{product.name}</h1>
                <p className="text-3xl font-semibold text-primary mb-6">${product.price.toFixed(2)}</p>
                <p className="text-muted-foreground mb-8 leading-relaxed">{product.description}</p>
                <Button 
                    size="lg"
                    className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90" 
                    onClick={() => addToCart(product)}
                >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                </Button>
            </div>
        </div>
    </div>
  );
}
