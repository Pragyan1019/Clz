import { NextResponse } from 'next/server';
import pool from '@/app/config/db';

export async function POST(request:Request) {
  try {
    const data = await request.json();
    const [result] = await pool.execute(
        'INSERT INTO '
    )
    return NextResponse.json({ message: 'Success', data });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}   