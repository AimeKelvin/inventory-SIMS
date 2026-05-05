// import the database connection (make sure your db file uses `export default db`)
import db from "../config/db.js";


// ==============================
// 1. DAILY STOCK OUT REPORT
// ==============================
export const getDailyStockOut = (req, res) => {

    // simple SQL query (no shortcuts, no aliases)
    const query = `
        SELECT 
            spare_parts.name,                 -- get the name of the spare part
            stock_out.quantity,               -- how many items went out
            stock_out.stock_out_date          -- the date of stock out

        FROM stock_out                        -- start from stock_out table

        JOIN spare_parts                      -- connect with spare_parts table
        ON stock_out.spare_part_id = spare_parts.spare_part_id  
                                             -- match IDs from both tables

        WHERE stock_out.stock_out_date = CURDATE()  
                                             -- only show today's records
    `;

    // execute the query
    db.query(query, (error, results) => {

        if (error) {
            // if something goes wrong, send error
            return res.status(500).json(error);
        }

        // send the data as response
        res.json(results);
    });
};



// ==============================
// 2. STOCK STATUS REPORT
// ==============================
export const getStockStatus = (req, res) => {

    const query = `
        SELECT 
            spare_parts.name,     -- name of the spare part

            -- total stock in (sum of all quantities added)
            IFNULL((
                SELECT SUM(quantity)
                FROM stock_in
                WHERE stock_in.spare_part_id = spare_parts.spare_part_id
            ), 0) AS total_stock_in,

            -- total stock out (sum of all quantities removed)
            IFNULL((
                SELECT SUM(quantity)
                FROM stock_out
                WHERE stock_out.spare_part_id = spare_parts.spare_part_id
            ), 0) AS total_stock_out,

            -- remaining = stock in - stock out
            IFNULL((
                SELECT SUM(quantity)
                FROM stock_in
                WHERE stock_in.spare_part_id = spare_parts.spare_part_id
            ), 0)
            -
            IFNULL((
                SELECT SUM(quantity)
                FROM stock_out
                WHERE stock_out.spare_part_id = spare_parts.spare_part_id
            ), 0)
            AS remaining_quantity

        FROM spare_parts   -- loop through every spare part
    `;

    db.query(query, (error, results) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(results);
    });
};