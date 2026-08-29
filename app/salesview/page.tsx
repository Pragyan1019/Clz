"use client";
import React from "react";

interface Sale {
  sid: number;
  pname: string;
  price: number;
  quantity: number;
  saledate: string;
}

export default function Salesview() {
  const [sales, setSales] = React.useState<Sale[]>([]);

  React.useEffect(() => {
    const fetchSales = async () => {
      const response = await fetch("/api/handlesales");
      const result = await response.json();
      console.log(result);
      setSales(result.data);
    };
    fetchSales();
  }, []);

  return (
    <div>
      This is daily sales viewed fetched from database
      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>Sale ID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity Sold</th>
            <th>Total Revenue</th>
            <th>Sale Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale.sid}>
              <td>{sale.sid}</td>
              <td>{sale.pname}</td>
              <td>{sale.price}</td>
              <td>{sale.quantity}</td>
              <td>{sale.price * sale.quantity}</td>
              <td>{sale.saledate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}