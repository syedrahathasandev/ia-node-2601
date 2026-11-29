import e from "express";
import connectDb from "./config/db.js";
import Router from "./route/todoRoute.js";
// import userRoute from "./route/userRoute.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = e();
app.use(e.json());

app.use("/api/v1/todos", Router);
// app.use("/api/v1/user", userRoute);

app.use(errorHandler);


app.listen(8000, async()=>{
    await connectDb();
    console.log("Server is Running at http://localhost:8000/");
});