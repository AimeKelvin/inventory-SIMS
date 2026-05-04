import {useState, useEffect} from 'react'

function App() {

  const [parts, setParts] = useState([])

  let fetchParts = async () => {
try{
     let response = await fetch("http://localhost:8001/spare-parts")
   let data = await response.json()
   setParts(data)
}catch(error){
  console.log(error)
}
  }

  useEffect(()=>{
    fetchParts()
  }, [])


  return (
    <div>
      <table border={1}>
<thead>
  <tr>
    <th>id</th>
    <th>name</th>
    <th>category</th>
    <th>unit price</th>
  </tr>
</thead>
<tbody>
  {parts.map(part => (
    <tr key = {part.spare_part_id}>
<td>{part.spare_part_id}</td>
<td>{part.name}</td>
<td>{part.category}</td>
<td>{part.unit_price}</td>
    </tr>
  ))
  }
</tbody>

      </table>
    
    </div>
  )
}

export default App