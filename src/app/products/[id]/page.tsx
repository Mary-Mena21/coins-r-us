"use client";

import { useRouter } from 'next/navigation';
import { useEffect, useState, use } from 'react';
import Link from 'next/link';

interface Coin {
  id: string;
  denomination: string;
  year: number;
  location: string;
  condition: string;
  price: number;
  related_products: string[];
}

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<Coin | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const res = await fetch(`/api/products/${id}`);
          if (!res.ok) {
            throw new Error(`Failed to fetch product: ${res.statusText}`);
          }
          const data = await res.json();
          setProduct(data.product);
          setRelatedProducts(data.relatedProducts);
        } catch (err: any) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id]);

  if (loading) return <div>Loading product...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!product) return <div>Product not found.</div>;

  return (
    <div>
      <h1>{product.denomination} ({product.year})</h1>
      <p>ID: {product.id}</p>
      <p>Location: {product.location}</p>
      <p>Condition: {product.condition}</p>
      <p>Price: ${product.price}</p>

      <h2>Related Products</h2>
      {relatedProducts.length > 0 ? (
        <ul>
          {relatedProducts.map((relatedProduct) => (
            <li key={relatedProduct.id}>
              <Link href={`/products/${relatedProduct.id}`}>
                {relatedProduct.denomination} ({relatedProduct.year})
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No related products found.</p>
      )}
    </div>
  );
}