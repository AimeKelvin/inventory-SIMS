import db from "../config/db.js"

let addSparePart = (req,res) => {
    let { name, category, unit_price } = req.body

    if (!name || !category || !unit_price){
        res.status(401).json({
            message: "Please provide full information about the spare part"
        })
    }

    let query = "INSERT INTO spare_parts(name, category, unit_price) VALUES (?,?,?)"
    db.query(query, [name, category, unit_price])

    res.status(201).json({
        message: "Spare part added succesfully !"
    })
}

let getSpareParts = (req,res) => {
    let query = "SELECT * FROM spare_parts"
    db.query(query, (err, result)=>{
        if(err){
            res.status(500).json({
                message: "Error"
            })
        }
        res.status(200).json(result)
    })
}

export {addSparePart, getSpareParts}