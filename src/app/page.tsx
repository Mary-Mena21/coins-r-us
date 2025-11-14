"use client";
import styles from "./page.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Coin {
  id: string;
  denomination: string;
  year: number;
  location: string;
  condition: string;
  price: number;
}

export default function Home() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/products");
        if (!res.ok) {
          throw new Error(`Failed to fetch coins: ${res.statusText}`);
        }
        const data = await res.json();
        setCoins(data.coins);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
  }, []);

  if (loading) return <div>Loading coins...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <main>
        <h1>Welcome to Coins R Us</h1>
        <p>This is a simple app to help you track your coins.</p>
        <p>You can add coins to your inventory, view your inventory, and more.</p>

        <h2>Available Coins</h2>
        {coins.length > 0 ? (
          <ul>
            {coins.map((coin) => (
              <li key={coin.id}>
                <Link href={`/products/${coin.id}`}>
                  {coin.denomination} ({coin.year}) - ${coin.price}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>No coins available.</p>
        )}
      </main>
    </div>
  );
}
