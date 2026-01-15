const express = require("express");
const cors = require ("cors");
const mysql= require("mysql");

const app = express();
app.use(express.json);
app.use(cors());

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"administradores"
})

app.get("/", (req,res) =>{
    const sql = 'SELECT * FROM General';
    db.query(sql, (err, data) =>{
        if(err) return app.json("Error");
        return app.json(data);
    });   
});

app.post('/create',(req,res)=>{
const sql = "INSERT INTO General (`id_objgeneral`, `objgeneral`) VALUES(?, ?)";
const values=[
 req.body.id_objgeneral,
 req.body.objgeneral
]
db.query(sql,[values],(err,data)=>{
    if(err) return res.json("Error");
    return res.json(data);
})

})


app.listen(8080, () => {
    console.log("listado");
})