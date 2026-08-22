import { NextResponse } from 'next/server';
import pool from '@/app/config/db';

export async function POST(request:Request) {
  try { 
    const data = await request.json();
    const { Productname: pname, Price, Quantity, Buydate } = data;
     await pool.execute(
      `INSERT INTO STOCKS_TABLE (pname, price, quantity, buydate) VALUES (?, ?, ?, ?)`,
      [pname, Price, Quantity, Buydate]
    );
    const [result]= await pool.execute('SELECT * FROM STOCKS_TABLE');
    return NextResponse.json({ message: 'Success', data: result });
    }catch (error) {
    console.error('API error:', error); 
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 400 }
    );

  }

}   

export async function GET(){
  try{
    const [result] = await pool.execute(
      `SELECT * FROM STOCKS_TABLE`
    );
    return NextResponse.json({data: result})
  }catch(error){
    console.log('API error:', error);
  }
}