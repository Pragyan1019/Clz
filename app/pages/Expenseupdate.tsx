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

export default function Expenseupdate() {
  const [expenses, setExpenses] = React.useState<Expense[]>([]);
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [editData, setEditData] = React.useState<Expense | null>(null);
  const [filterDate, setFilterDate] = React.useState("");

  const fetchExpenses = async (date?: string) => {
    const url = date
      ? `/api/handleexpense?date=${date}`
      : "/api/handleexpense";
    const response = await fetch(url);
    const result = await response.json();
    setExpenses(result.data);
  };

  React.useEffect(() => {
    fetchExpenses();
  }, []);

  const handleFilterChange = (value: string) => {
    setFilterDate(value);
    fetchExpenses(value);
  };

  const startEdit = (expense: Expense) => {
    setEditingId(expense.pid);
    setEditData({ ...expense });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData(null);
  };

  const handleChange = (field: keyof Expense, value: string) => {
    if (!editData) return;
    setEditData({
      ...editData,
      [field]:
        field === "costprice" ||
        field === "discount" ||
        field === "soldprice" ||
        field === "stockused"
          ? Number(value)
          : value,
    });
  };

  const saveEdit = async () => {
    if (!editData) return;

    const response = await fetch("/api/handleexpense", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });

    if (response.ok) {
      setExpenses((prev) =>
        prev.map((s) => (s.pid === editData.pid ? editData : s))
      );
      setEditingId(null);
      setEditData(null);
    } else {
      console.error("Failed to update record");
    }
  };

  return (
    <div>
      This is revenue and expense records fetched from database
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
            <th>PID</th>
            <th>Product Name</th>
            <th>Cost Price</th>
            <th>Discount</th>
            <th>Sold Price</th>
            <th>Stock Used</th>
            <th>Profit</th>
            <th>Entry Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => {
            const isEditing = editingId === expense.pid;
            const row = isEditing && editData ? editData : expense;
            const profit = (row.soldprice - row.costprice - row.discount) * row.stockused;

            return (
              <tr key={expense.pid}>
                <td>{expense.pid}</td>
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
                      value={row.costprice}
                      onChange={(e) =>
                        handleChange("costprice", e.target.value)
                      }
                    />
                  ) : (
                    row.costprice
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={row.discount}
                      onChange={(e) =>
                        handleChange("discount", e.target.value)
                      }
                    />
                  ) : (
                    row.discount
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={row.soldprice}
                      onChange={(e) =>
                        handleChange("soldprice", e.target.value)
                      }
                    />
                  ) : (
                    row.soldprice
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={row.stockused}
                      onChange={(e) =>
                        handleChange("stockused", e.target.value)
                      }
                    />
                  ) : (
                    row.stockused
                  )}
                </td>
                <td>{profit}</td>
                <td>
                  {isEditing ? (
                    <input
                      type="date"
                      value={row.entrydate}
                      onChange={(e) =>
                        handleChange("entrydate", e.target.value)
                      }
                    />
                  ) : (
                    row.entrydate
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <>
                      <button onClick={saveEdit}>Save</button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <button onClick={() => startEdit(expense)}>Edit</button>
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