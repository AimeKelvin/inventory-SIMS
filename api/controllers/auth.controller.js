import db from "../config/db.js"
import bcrypt from "bcryptjs"

let register = async (req, res) => {
let { username, password } = req.body

if(!username || !password ){
    return res.status(400).json({
        message: "Please provide all credentials"
    })
}

let hashedPassword = await bcrypt.hash(password, 10)

let query = "INSERT INTO users(username, password) VALUES (?,?)"
db.query(query, [username, hashedPassword], (err, result)=>{
    if(err){
        return res.status(500).json(err)
    }

    res.status(201).json({
        message: "User created succesfully !"
    })
})
}

let login = (req, res) => {
  let { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
    async (err, rows) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      let user = rows[0];
      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      let match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({
          message: "nkawe koko !!"
        });
      }


      req.session.user = user;

      res.json({
        message: "Gerayo shaa !!"
      });
    }
  );
};


export {register, login}