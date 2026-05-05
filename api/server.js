import express from 'express';
import db from "./config/db.js";
import cors from "cors"
import session from "express-session";
import authRoutes from "./routes/auth.routes.js"
import sparepartRoutes from "./routes/spare_parts.routes.js"
import stockOutRoutes from "./routes/stock_out.routes.js"
import stockInRoutes from "./routes/stock_in.routes.js"
import reportRoutes from "./routes/report.routes.js"

const app = express();
app.use(express.json())
 
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(session({
  secret: "This is a sexy secret key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, // important for localhost HTTP
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.use("/auth", authRoutes)
app.use("/spare-parts", sparepartRoutes)
app.use("/stockout", stockOutRoutes)
app.use("/stockin", stockInRoutes)
app.use("/reports", reportRoutes)

app.listen(8001, ()=>{
    console.log('Server is running on port 8001');
})