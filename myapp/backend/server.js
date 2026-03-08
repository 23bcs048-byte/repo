const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("./students.db");

// Create table
db.run(`
CREATE TABLE IF NOT EXISTS students(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
phone TEXT
)
`);

// Add student
app.post("/add-user", (req, res) => {
const { name, phone } = req.body;

db.run(
"INSERT INTO students (name, phone) VALUES (?,?)",
[name, phone],
function(err){
if(err){
res.status(500).send(err);
}else{
res.send({message:"Student Added"});
}
}
);
});

// Get students
app.get("/users", (req,res)=>{
db.all("SELECT * FROM students",(err,rows)=>{
res.send(rows);
});
});

// Delete student
app.delete("/delete-user/:id",(req,res)=>{
const id = req.params.id;

db.run("DELETE FROM students WHERE id=?",id,(err)=>{
if(err){
res.status(500).send(err);
}else{
res.send({message:"Student Deleted"});
}
});
});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});