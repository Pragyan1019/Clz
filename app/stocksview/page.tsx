  "use client";
  import React from "react";

  interface Stock {
    sid: number;
    pname: string;
    price: number;
    quantity: number;
    buydate: string;
  }

  export default function Stocksview() {
    const [stocks, setStocks] = React.useState<Stock[]>([]);

    React.useEffect(() => {
      const fetchStocks = async () => {
        const response = await fetch("/api/handlestocks");
        const result = await response.json();
        console.log(result);
        setStocks(result.data);
      };
      fetchStocks();
    }, []);

    return (
      <div>
        This is stocks viewed fetched from database
  <table border={1} cellPadding={10} cellSpacing={0}>
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Buy Date</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock) => (
              <tr key={stock.sid}>
                <td>{stock.sid}</td>  
                <td>{stock.pname}</td>
                <td>{stock.price}</td>
                <td>{stock.quantity}</td>
                <td>{stock.price * stock.quantity}</td>
                <td>{stock.buydate}</td>
              </tr>
            ))}
          </tbody>
        </table>
            </div>
    );
  }