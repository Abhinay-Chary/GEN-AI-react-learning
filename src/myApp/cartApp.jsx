import { useLocation } from "react-router-dom";
import * as XLSX from "xlsx"
import { saveAs } from "file-saver";
import { jsPDF } from "jspdf";

export function CartApp(){
    const l= useLocation();
    const vals = l.state || [];
    const rows = vals.map((item) => {
        const key = Object.keys(item)[0];
        return {
            ...item,
            Access: item.Access || item[key],
        };
    });
    const exportToPDF=()=>{
        const doc = new jsPDF();
        let y = 20;

        doc.setFontSize(16);
        doc.text("Cart Export", 14, y);
        y += 12;

        doc.setFontSize(11);
        doc.text("ACCESS", 14, y);
        doc.text("Portal to download", 60, y);
        doc.text("version to download", 145, y);
        y += 8;

        rows.forEach((item, index) => {
            if (y > 280) {
                doc.addPage();
                y = 20;
                doc.setFontSize(11);
                doc.text("ACCESS", 14, y);
                doc.text("Portal to download", 60, y);
                doc.text("version to download", 145, y);
                y += 8;
            }

            const access = String(item["Access"] ?? "");
            const portal = String(item["Portal to download"] ?? "");
            const version = String(item["Version To download"] ?? "");

            doc.text(access, 14, y);
            doc.text(portal.slice(0, 35), 60, y);
            doc.text(version.slice(0, 18), 145, y);
            y += 8;
        });

        doc.save("data.pdf");
    }
    const exportToExcel=()=>{

        const worksheet = XLSX.utils.json_to_sheet(rows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook,worksheet,"sheet1");
        
        const ebuffer= XLSX.write(workbook,{bookType:"xlsx",type:"array"})
const b = new Blob([ebuffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
saveAs(b, "data.xlsx");


    }
console.log(vals)
    return(
        <>
       <h1>excel view & download</h1>
       <div style={{display:"flex",gap:"2px", justifyContent:"center",alignContent:"center"}}>
       <button onClick={exportToExcel}>export to Excel</button>
       <button onClick={exportToPDF}>export to PDF</button>
       </div>
       <table>
        <tbody>
            <tr key="22">
                <th>
                    ACCESS
                </th>
                <th>
                    Portal to download
                </th>
                <th>
                    version to download
                </th>
            </tr>
          { rows.map((x,i)=>{

 return <tr key={i}>
    <td>
        {x["Access"]}
    </td>
                <td>
                    {x["Portal to download"]}
                </td>
                <td>
                   {x["Version To download"]}
                </td>
            </tr>
            
          })
          }
        </tbody>
       </table>
       </>
    )
}