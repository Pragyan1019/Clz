"use client";
import Stocksupdate from "./Stocksupdate";
export default function Stocks() {

  const Formsubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const Productname = formdata.get("Productname");
    const Price =Number(formdata.get("Price"));
    const Quantity = Number(formdata.get("Quantity"));
    const Buydate = formdata.get("Buydate")?.slice(0,10);
    console.log(Productname, Price, Quantity, Buydate);
    const response = await fetch("/api/handlestocks", {
      method: "POST",
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({
        Productname,
        Price,
        Quantity,
        Buydate,
      }),
    });
        if(response.ok){
        e.currentTarget.reset();
    }
  };
  return (
    <div>
      This is restaurant management system.
      <form onSubmit={Formsubmit}>
        <div>Add a new product in the stock</div>
        <table className="border w-[80vw]" cellPadding={10} cellSpacing={20}>
          <thead>
            <tr>
              <th>Product_name</th>
              <th>Price(per product)</th>
              <th>Quantity</th>
              <th>Bought_Date</th>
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
                  placeholder="Enter the Quantity"
                  required
                />
              </td>
              <td>
                <input
                  type="date"
                  name="Buydate"
                  className="border"
                  placeholder="Enter the Bought date"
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
      <div>Update the current </div>
      <Stocksupdate/>
    </div>
  );
}
