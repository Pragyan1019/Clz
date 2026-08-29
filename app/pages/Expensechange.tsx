"use client";
import Expenseupdate from "./Expenseupdate";

export default function Expense() {
  const Formsubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const Productname = formdata.get("Productname");
    const Costprice = Number(formdata.get("Costprice"));
    const Discount = Number(formdata.get("Discount"));
    const Soldprice = Number(formdata.get("Soldprice"));
    const Stockused = Number(formdata.get("Stockused"));
    const Entrydate = formdata.get("Entrydate")?.slice(0, 10);
    console.log(Productname, Costprice, Discount, Soldprice, Stockused, Entrydate);
    const response = await fetch("/api/handleexpense", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Productname,
        Costprice,
        Discount,
        Soldprice,
        Stockused,
        Entrydate,
      }),
    });
    if(response.ok){
        e.currentTarget.reset();
    }

  };

  return (
    <div>
      This is revenue and expense tracking.
      <form onSubmit={Formsubmit}>
        <div>Add a new revenue/expense record</div>
        <table className="border w-[80vw]" cellPadding={10} cellSpacing={20}>
          <thead>
            <tr>
              <th>Product_name</th>
              <th>Cost_Price</th>
              <th>Discount</th>
              <th>Sold_Price</th>
              <th>Stock_Used</th>
              <th>Entry_Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <input
                  type="text"
                  name="Productname"
                  className="border"
                  placeholder="Enter the Product name"
                  required
                />
              </td>
              <td>
                <input
                  type="number"
                  name="Costprice"
                  className="border"
                  placeholder="Enter the cost price"
                  required
                />
              </td>
              <td>
                <input
                  type="number"
                  name="Discount"
                  className="border"
                  placeholder="Enter the discount"
                  required
                />
              </td>
              <td>
                <input
                  type="number"
                  name="Soldprice"
                  className="border"
                  placeholder="Enter the sold price"
                  required
                />
              </td>
              <td>
                <input
                  type="number"
                  name="Stockused"
                  className="border"
                  placeholder="Enter stock used"
                  required
                />
              </td>
              <td>
                <input
                  type="date"
                  name="Entrydate"
                  className="border"
                  placeholder="Enter the date"
                  required
                />
              </td>
              <td>
                <button type="submit" className="hover:cursor-pointer">
                  Submit
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
      <div>Update the current records</div>
      <Expenseupdate />
    </div>
  );
}