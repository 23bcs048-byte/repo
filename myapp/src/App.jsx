import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {

const [name,setName]=useState("");
const [phone,setPhone]=useState("");
const [students,setStudents]=useState([]);

const API="http://localhost:5000";

const addStudent = async () =>{
await axios.post(`${API}/add-user`,{
name:name,
phone:phone
});
getStudents();
}

const getStudents = async ()=>{
const res = await axios.get(`${API}/users`);
setStudents(res.data);
}

const deleteStudent = async (id)=>{
await axios.delete(`${API}/delete-user/${id}`);
getStudents();
}

useEffect(()=>{
getStudents();
},[]);

return (
<div style={{padding:"40px"}}>

<h2>Student Admission</h2>

<input
placeholder="Student Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Phone Number"
onChange={(e)=>setPhone(e.target.value)}
/>

<button onClick={addStudent}>Add Student</button>

<h3>Student List</h3>

{students.map((s)=>(
<div key={s.id}>
{s.name} - {s.phone}
<button onClick={()=>deleteStudent(s.id)}>Delete</button>
</div>
))}

</div>
);
}

export default App;