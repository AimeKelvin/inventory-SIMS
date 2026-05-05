import db from "../config/db.js"

let addStockIn = (req, res) => {
  let { spare_part_id, quantity, stock_in_date } = req.body;

  db.query(
    "INSERT INTO stock_in (spare_part_id, quantity, stock_in_date) VALUES (?, ?, ?)",
    [spare_part_id, quantity, stock_in_date],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      return res.status(201).json({
        message: "Added stockin record",
        result
      });
    }
  );
};


const getStockIn = (req, res) => {
  db.query("SELECT * FROM stock_in", (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching stock in" });
    }

    return res.status(200).json(result);
  });
};

export {addStockIn, getStockIn}