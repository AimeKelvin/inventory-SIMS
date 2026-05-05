import db from "../config/db.js"

export const createStockOut = (req, res) => {
  let { spare_part_id, quantity, unit_price, stock_out_date } = req.body;

  db.query(
    "INSERT INTO stock_out (spare_part_id, quantity, unit_price, stock_out_date) VALUES (?, ?, ?, ?)",
    [spare_part_id, quantity, unit_price, stock_out_date],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Error creating stock out" });
      }

      res.json({ message: "Stock out added" });
    }
  );
};


export const getStockOut = (req, res) => {
  db.query("SELECT * FROM stock_out", (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching stock out" });
    }

    res.json(rows);
  });
};

export const getOneStockOut = (req, res) => {
  let id = req.params.id;

  db.query(
    "SELECT * FROM stock_out WHERE stock_out_id = ?",
    [id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: "Error fetching stock out" });
      }

      res.json(rows[0]);
    }
  );
};


export const updateStockOut = (req, res) => {
  let id = req.params.id;
  let { spare_part_id, quantity, unit_price, stock_out_date } = req.body;

  db.query(
    "UPDATE stock_out SET spare_part_id = ?, quantity = ?, unit_price = ?, stock_out_date = ? WHERE stock_out_id = ?",
    [spare_part_id, quantity, unit_price, stock_out_date, id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Error updating stock out" });
      }

      res.json({ message: "Stock out updated" });
    }
  );
};

export const deleteStockOut = (req, res) => {
  let id = req.params.id;

  db.query(
    "DELETE FROM stock_out WHERE stock_out_id = ?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Error deleting stock out" });
      }

      res.json({ message: "Stock out deleted" });
    }
  );
};