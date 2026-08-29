"use client";
import React from "react";

interface Stock {
  sid: number;
  pname: string;
  price: number;
  quantity: number;
  buydate: string;
}

export default function Stocksupdate() {
  const [stocks, setStocks] = React.useState<Stock[]>([]);
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [editData, setEditData] = React.useState<Stock | null>(null);
  const [filterDate, setFilterDate] = React.useState("");

  const fetchStocks = async (date?: string) => {
    const url = date ? `/api/handlestocks?date=${date}` : "/api/handlestocks";
    const response = await fetch(url);
    const result = await response.json();
    setStocks(result.data);
  };

  React.useEffect(() => {
    fetchStocks();
  }, []);

  const handleFilterChange = (value: string) => {
    setFilterDate(value);
    fetchStocks(value);
  };

  const startEdit = (stock: Stock) => {
    setEditingId(stock.sid);
    setEditData({ ...stock });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData(null);
  };

  const handleChange = (field: keyof Stock, value: string) => {
    if (!editData) return;
    setEditData({
      ...editData,
      [field]:
        field === "price" || field === "quantity" ? Number(value) : value,
    });
  };

  const saveEdit = async () => {
    if (!editData) return;

    const response = await fetch("/api/handlestocks", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });

    if (response.ok) {
      setStocks((prev) =>
        prev.map((s) => (s.sid === editData.sid ? editData : s))
      );
      setEditingId(null);
      setEditData(null);
    } else {
      console.error("Failed to update stock");
    }
  };

  return (
    <div>
      This is stocks viewed fetched from database
      <div>
        Filter by date:{" "}
        <input
          type="date"
          value={filterDate}
          onChange={(e) => handleFilterChange(e.target.value)}
        />
        <button onClick={() => handleFilterChange("")}>Clear</button>
      </div>
      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>SID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Buy Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock) => {
            const isEditing = editingId === stock.sid;
            const row = isEditing && editData ? editData : stock;

            return (
              <tr key={stock.sid}>
                <td>{stock.sid}</td>
                <td>
                  {isEditing ? (
                    <input
                      value={row.pname}
                      onChange={(e) => handleChange("pname", e.target.value)}
                    />
                  ) : (
                    row.pname
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={row.price}
                      onChange={(e) => handleChange("price", e.target.value)}
                    />
                  ) : (
                    row.price
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={row.quantity}
                      onChange={(e) =>
                        handleChange("quantity", e.target.value)
                      }
                    />
                  ) : (
                    row.quantity
                  )}
                </td>
                <td>{row.price * row.quantity}</td>
                <td>
                  {isEditing ? (
                    <input
                      type="date"
                      value={row.buydate}
                      onChange={(e) =>
                        handleChange("buydate", e.target.value)
                      }
                    />
                  ) : (
                    row.buydate
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <>
                      <button onClick={saveEdit}>Save</button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <button onClick={() => startEdit(stock)}>Edit</button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}