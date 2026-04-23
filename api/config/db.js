import mysql from 'mysql2';

let db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"inventory_sims"
});

db.connect((err)=>{
    if(err){
        console.log("Error connecting to database: ", err);
    }else{
        console.log("Connected to database");
    }
});

export default db;