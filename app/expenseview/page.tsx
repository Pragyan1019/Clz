"use client";
import React from "react";

interface Expense {
  pid: number;
  pname: string;
  costprice: number;
  discount: number;
  soldprice: number;
  stockused: number;
  entrydate: string;
}

export default function Expenseview() {
  const [expenses, setExpenses] = React.useState<Expense[]>([]);

  React.useEffect(() => {
    const fetchExpenses = async () => {
      const response = await fetch("/api/handleexpense");
      const result = await response.json();
      console.log(result);
      setExpenses(result.data);
    };
    fetchExpenses();
  }, []);

  return (
    <div>
      This is revenue and expense records fetched from database
      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Cost Price</th>
            <th>Discount</th>
            <th>Sold Price</th>
            <th>Stock Used</th>
            <th>Profit</th>
            <th>Entry Date</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.pid}>
              <td>{expense.pid}</td>
              <td>{expense.pname}</td>
              <td>{expense.costprice}</td>
              <td>{expense.discount}</td>
              <td>{expense.soldprice}</td>
              <td>{expense.stockused}</td>
              <td>
                {(expense.soldprice - expense.costprice - expense.discount) *
                  expense.stockused}
              </td>
              <td>{expense.entrydate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}