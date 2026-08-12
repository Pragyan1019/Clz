'use client'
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

  const Formsubmit = (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const formdata = new FormData(e.currentTarget);
    const Productname= formdata.get('Productname')
    const Price = formdata.get('Price')
    const Quantity = formdata.get('Quantity')
    const Buydate = formdata.get('Buydate')
      console.log(Productname, Price, Quantity, Buydate); 
     }
  return (
    <div>
      This is restaurant management system.
      <form onSubmit={Formsubmit} >
      <table className="border w-[80vw]" cellPadding={10} cellSpacing={20}>
          <thead>
              <th>Product_name</th>
              <th>Price(per product)</th>
              <th>Quantity</th>
              <th>Bought_Date</th>
          </thead>
          <tbody>
              <td>
                  <input type="text" id="Productname" name="Productname" className="border" placeholder="Enter the Product name" required/>
              </td>
              <td>
                  <input type="number" id="Price" name="Price" className="border" placeholder="Enter the price per product" required/>
              </td>
              <td>
                  <input type="number" id="Quantity" name="Quantity" className="border" placeholder="Enter the Quantity" required/>
              </td>
              <td>
                  <input type="date" id="Buydate" name="Buydate" className="border" placeholder="Enter the Bought date" required/>
              </td>
              <td>
                  <button type="submit" className="hover:cursor-pointer">Submit</button>
              </td>
          </tbody>
      </table>
      </form>
    </div>
  );
}
