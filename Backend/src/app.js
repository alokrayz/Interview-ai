import express from "express";
import { authRouter } from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))


/* Using all the routes */
app.use("/api/auth", authRouter);

// app.get("/", (req, res) => {
//     res.send("Welcome to the AI Interview API");
// });


export {app};