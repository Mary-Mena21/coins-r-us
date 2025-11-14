import { NextResponse } from 'next/server';
import fsPromises from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data/database.json');

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    console.log(`API: Received product ID: ${id}`);
    const jsonData = await fsPromises.readFile(dataFilePath, 'utf-8');
    const data = JSON.parse(jsonData);
    const coins = data.coins;

    const product = coins.find((coin: any) => coin.id === id);
    console.log(`API: Product found: ${!!product}`);

    if (!product) {
      return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    const relatedProducts = product.related_products.map((relatedId: string) => {
      return coins.find((coin: any) => coin.id === relatedId);
    }).filter(Boolean); // Filter out any undefined if a related product ID doesn't exist

    return NextResponse.json({ product, relatedProducts });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}