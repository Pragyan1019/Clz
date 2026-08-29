import { NextResponse } from 'next/server';
import pool from '@/app/config/db';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const {
      Productname: pname,
      Costprice,
      Discount,
      Soldprice,
      Stockused,
      Entrydate,
    } = data;
    await pool.execute(
      `INSERT INTO REVENUE_EXPENSE_TABLE (pname, costprice, discount, soldprice, stockused, entrydate) VALUES (?, ?, ?, ?, ?, ?)`,
      [pname, Costprice, Discount, Soldprice, Stockused, Entrydate]
    );
    const [result] = await pool.execute('SELECT * FROM REVENUE_EXPENSE_TABLE');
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
        `SELECT * FROM REVENUE_EXPENSE_TABLE WHERE entrydate = ?`,
        [date]
      );
    } else {
      [result] = await pool.execute(`SELECT * FROM REVENUE_EXPENSE_TABLE`);
    }

    return NextResponse.json({ data: result });
  } catch (error) {
    console.log('API error:', error);
  }
}

export async function PUT(req: Request) {
  const body = await req.json();
  const { pid, pname, costprice, discount, soldprice, stockused, entrydate } = body;
  const cleanDate = entrydate ? entrydate.slice(0, 10) : entrydate;

  await pool.execute(
    "UPDATE revenue_expense_table SET pname = ?, costprice = ?, discount = ?, soldprice = ?, stockused = ?, entrydate = ? WHERE pid = ?",
    [pname, costprice, discount, soldprice, stockused, cleanDate, pid]
  );

  return NextResponse.json({ success: true });
}