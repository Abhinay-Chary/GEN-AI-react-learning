
import { createPortal } from "react-dom";
import { TableResults } from "./tbresults";
 export function DialogBox(){
 return createPortal(
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '8px'
      }}>

        {TableResults({data:[{name:"abhi",id:1},{name:"abhinay",id:2}]})}
       
      </div>
    </div>,
    document.body
  );
}