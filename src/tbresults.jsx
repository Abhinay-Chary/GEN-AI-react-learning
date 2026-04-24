
export function TableResults({ data }){
    console.log(data);
    return(
          <table border={1}>
    <tbody>
    <tr>
      <th>
Name
</th>
      <th>
id
</th>
    </tr>
</tbody>
{data.map(((x)=>{
return(
  <tbody key={x.id}>
  <tr >
    <td>{x.name}</td>
    <td>{x.id}</td>
  </tr>
  </tbody>
)
}))}

  </table>
    )
}