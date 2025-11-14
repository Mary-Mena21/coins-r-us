import { NextResponse } from 'next/server';
import fsPromises from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data/database.json');

export async function GET() {
  try {
    const jsonData = await fsPromises.readFile(dataFilePath, 'utf-8');
    const data = JSON.parse(jsonData);
    const coins = data.coins;

    return NextResponse.json({ coins });
  } catch (error) {
    console.error('Error fetching all products:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}