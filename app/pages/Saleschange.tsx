"use client";
import Salesupdate from "./Salesupdate";

export default function Sales() {
  const Formsubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const Productname = formdata.get("Productname");
    const Price = Number(formdata.get("Price"));
    const Quantity = Number(formdata.get("Quantity"));
    const Saledate = formdata.get("Saledate")?.slice(0, 10);
    console.log(Productname, Price, Quantity, Saledate);
    const response = await fetch("/api/handlesales", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Productname,
        Price,
        Quantity,
        Saledate,
      }),
    });
        if(response.ok){
        e.currentTarget.reset();
    }
  };

  return (
    <div>
      This is daily sales tracking.
      <form onSubmit={Formsubmit}>
        <div>Add a new sale record</div>
        <table className="border w-[80vw]" cellPadding={10} cellSpacing={20}>
          <thead>
            <tr>
              <th>Product_name</th>
              <th>Price(per product)</th>
              <th>Quantity Sold</th>
              <th>Sale_Date</th>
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
                  name="Price"
                  className="border"
                  placeholder="Enter the price per product"
                  required
                />
              </td>
              <td>
                <input
                  type="number"
                  name="Quantity"
                  className="border"
                  placeholder="Enter the Quantity sold"
                  required
                />
              </td>
              <td>
                <input
                  type="date"
                  name="Saledate"
                  className="border"
                  placeholder="Enter the sale date"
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
      <div>Update the current sales</div>
      <Salesupdate />
    </div>
  );
}