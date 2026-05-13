import dotenv from "dotenv"
dotenv.config({ path: ".env" })
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDB } from "./database/db.js";
import { errorMiddleware } from "./middlewares/errorMiddlewares.js";
import authRouter from "./routes/authRouter.js";
import bookRouter from "./routes/bookRouter.js";
import userRouter from "./routes/userRouter.js";
import borrowRouter from "./routes/borrowRouter.js"

import expressFileupload from "express-fileupload";


import { notifyUser } from "./services/notifyUsers.js";
import { removeUnverifiedAccounts } from "./services/removeUnverifiedAccounts.js";
// config({ path: "./config/config.env" });
// dotenv.config({ path: "./config/config.env" })

export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(expressFileupload({
    useTempFiles: true,
    tempFileDir: "/tmp/"
}))
app.use(cookieParser());


app.use(cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));

// console.log("process.env.FRONTEND_URL",process.env.FRONTEND_URL);


// app.get("/", (req, res)=>{
//     res.send("working")
// })
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/book", bookRouter);
app.use("/api/v1/borrow", borrowRouter);
app.use("/api/v1/user", userRouter);

notifyUser();
removeUnverifiedAccounts();
connectDB();

app.use(errorMiddleware)