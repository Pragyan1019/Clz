"use client";
import React from "react";
export default function Stocksview() {
    const [stocks, setStocks] = React.useState<any[]>([]);

    React.useEffect(() => {
        const fetchStocks = async() =>{
            const response = await fetch("/api/handlestocks")
            console.log(response)
    }})

  return (
    <div>This is stocks viewed fetched from database</div>
  );
}
