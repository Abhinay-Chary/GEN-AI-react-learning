import { useEffect, useState } from "react";


export function Learn({getItems}){
 const [items, setItems] = useState([]);
useEffect(() => {
    setItems(getItems());
    console.log("Items updated:", getItems());
}, [getItems]);
 
  return items.map((item) => <div key={item}>{item}</div>);

}
 
    
