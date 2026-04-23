import express from 'express';
import db from "./config/db.js";
import session from "express-session";
import authRoutes from "./routes/auth.routes.js"
import sparepartRoutes from "./routes/spare_parts.routes.js"


const app = express();
app.use(express.json())

app.use(session({
    secret: "This is a sexy secret key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: true,
        maxAge: 1000 * 60 * 60 * 24 
    }
}))

app.use(authRoutes)
app.use(sparepartRoutes)


app.listen(8001, ()=>{
    console.log('Server is running on port 8001');
})