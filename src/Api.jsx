import { useEffect, useState } from "react"
import axios from 'axios'

// function Api(){
//     const [frm,setfrm]=useState([])
//     function datainsert(e){
//         const{name,value}=e.target
//         setfrm({...frm,[name]:value})
//     }

//     function datasubmit(e){
//         axios.post("http://localhost:3000/practice",frm)
//         .then(alert("data insert successfully"))
//     }

//     return(<>
    
//     <h1>Insert form</h1>

//     <form onSubmit={datasubmit}>
//         <input type="text" name="name" placeholder="Enter name"  onChange={datainsert} />
//         <input type="number" name="age" placeholder="Enter age" onChange={datainsert} />
//         <input type="text" name="city" placeholder="enter city" onChange={datainsert} />
//         <input type="number" name="contact" placeholder="enter contact" onChange={datainsert} />
//         <input type="submit" />
//     </form>

//     </>)
// }
// export default Api

function Api(){
const [frm,setfrm]=useState([])
const [shw,setshw]=useState([])

function datainsert(e){
    const{name,value}=e.target
    setfrm({...frm,[name]:value})
}
function datasubmit(e){
    axios.post('http://localhost:3000/practice',frm)
    .then(alert("data insert successfully"))
}
useEffect((e)=>{
    axios.get('http://localhost:3000/practice')
    .then((res)=>{
            setshw(res.data)
})

})
    return(<>
    <h1>data insert form</h1>
    <form onSubmit={datasubmit}>
        Name: <input type="text" name="name" onChange={datainsert} />
        Age: <input type="number" name="age" onChange={datainsert} />
        City: <input type="text" name="city" onChange={datainsert} />
        Contact: <input type="number" name="contact" onChange={datainsert} />

        <input type="submit" />
    </form>

    <table border="3">
        
        <th>ID</th>
        <th>NAME</th>
        <th>AGE</th>
        <th>CITY</th>
        <th>CONTACT</th>

        
            {
                shw.map((e)=>{
                    return(<>
                    <tr>

                        <td>{e.id}</td>
                        <td>{e.name}</td>
                        <td>{e.age}</td>
                        <td>{e.city}</td>
                        <td>{e.contact}</td>
                    </tr>
                    </>)
                })
                
            }
        
    </table>

    </>)
}
export default Api