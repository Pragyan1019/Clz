import { NextResponse } from 'next/server';
import pool from '@/app/config/db';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { Productname: pname, Price, Quantity, Buydate } = data;
    await pool.execute(
      `INSERT INTO STOCKS_TABLE (pname, price, quantity, buydate) VALUES (?, ?, ?, ?)`,
      [pname, Price, Quantity, Buydate]
    );
    const [result] = await pool.execute('SELECT * FROM STOCKS_TABLE');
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
        `SELECT * FROM STOCKS_TABLE WHERE buydate = ?`,
        [date]
      );
    } else {
      [result] = await pool.execute(`SELECT * FROM STOCKS_TABLE`);
    }

    return NextResponse.json({ data: result });
  } catch (error) {
    console.log('API error:', error);
  }
}

export async function PUT(req: Request) {
  const body = await req.json();
  const { sid, pname, price, quantity, buydate } = body;
  const cleanDate = buydate ? buydate.slice(0, 10) : buydate;

  await pool.execute(
    "UPDATE stocks_table SET pname = ?, price = ?, quantity = ?, buydate = ? WHERE sid = ?",
    [pname, price, quantity, cleanDate, sid]
  );

  return NextResponse.json({ success: true });
}