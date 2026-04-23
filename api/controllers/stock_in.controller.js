import db from "../config/db.js"

let addStockIn = (req,res) => {
  let { spare_part_id, quantity , stock_in_date } = req.body;
  
  db.query("INSERT INTO (spare_part_id, quantity, stock_in_date) VALUES (?, ?, ?)", [spare_part_id, quantity , stock_in_date], (err, row)=>{
    if(err){
        res.status(500).json({
            message: "Error creating stockin record"
        })

        res.status(200).json({
            message: "Added stockin record"
        })
    }

  })
}


const getStockIn = (req, res) => {
  db.query("SELECT * FROM stock_in", (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching stock in" });
    }

    res.json(rows);
  });
};

export {addStockIn, getStockIn}