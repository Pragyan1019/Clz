import { NextResponse } from 'next/server';
import pool from '@/app/config/db';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { Productname: pname, Price, Quantity, Saledate } = data;
    await pool.execute(
      `INSERT INTO DAILY_SALES_TABLE (pname, price, quantity, saledate) VALUES (?, ?, ?, ?)`,
      [pname, Price, Quantity, Saledate]
    );
    const [result] = await pool.execute('SELECT * FROM DAILY_SALES_TABLE');
    return NextResponse.json({ message: 'Success', data: result });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 400 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    let result;
    if (date) {
      [result] = await pool.execute(
        `SELECT * FROM DAILY_SALES_TABLE WHERE saledate = ?`,
        [date]
      );
    } else {
      [result] = await pool.execute(`SELECT * FROM DAILY_SALES_TABLE`);
    }

    return NextResponse.json({ data: result });
  } catch (error) {
    console.log('API error:', error);
  }
}

export async function PUT(req: Request) {
  const body = await req.json();
  const { sid, pname, price, quantity, saledate } = body;
  const cleanDate = saledate ? saledate.slice(0, 10) : saledate;

  await pool.execute(
    "UPDATE daily_sales_table SET pname = ?, price = ?, quantity = ?, saledate = ? WHERE sid = ?",
    [pname, price, quantity, cleanDate, sid]
  );

  return NextResponse.json({ success: true });
}