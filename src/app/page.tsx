import ProductList from '@/components/product-list';
import { Suspense } from 'react';

export default function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const page = typeof searchParams.page === 'string' ? Number(searchParams.page) : 1;
  const limit = typeof searchParams.limit === 'string' ? Number(searchParams.limit) : 8;

  return (
    <div>
      <h1 className="text-4xl font-headline font-bold text-center mb-12">Our Products</h1>
      <Suspense fallback={<p>Loading products...</p>}>
        <ProductList page={page} limit={limit} />
      </Suspense>
    </div>
  );
}
