import bodyParser from "body-parser";
import express from "express"
import Router from "./routes/routes.js";
import AdminRoutes from "./routes/adminRoutes.js";
import Connection from "./db/db.js";
import dotenv from "dotenv"
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
const app = express();
const port = 3000;
dotenv.config()

app.use(cors())

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use("/",Router)
app.use('/admin', AdminRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
await Connection(process.env.DATABASEURI)

app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)
})  