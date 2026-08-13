"use client";
import Image from "next/image";

export default function Home() {
  // const Formsubmit = async(formData:FormData)=>{
  //   'use server'
  //   const Productname= formData.get('Productname')
  //   const Price = formData.get('Price')
  //   const Quantity = formData.get('Quantity')
  //   const Buydate = formData.get('Buydate')
  //     console.log(Productname, Price, Quantity, Buydate);
  // }

  const Formsubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const Productname = formdata.get("Productname");
    const Price = formdata.get("Price");
    const Quantity = formdata.get("Quantity");
    const Buydate = formdata.get("Buydate");
    console.log(Productname, Price, Quantity, Buydate);
    const response = await fetch("/api/handlestocks", {
      method: "POST",
      headers:{'Conetent-Type':'application/json'},
      body: JSON.stringify({
        Productname,
        Price,
        Quantity,
        Buydate,
      }),
    });
    const result = await response.json();
    console.log(result);
  };
  return (
    <div>
      This is restaurant management system.
      <form onSubmit={Formsubmit}>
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
    </div>
  );
}
