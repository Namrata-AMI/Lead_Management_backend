import dotenv from "dotenv";
dotenv.config();


import express from "express";
import mongoose from "mongoose";
import leadRoutes from "./routes/leadRoutes.js";


const app = express();
const dbUrl = process.env.MONGO_URL;
const port = process.env.PORT || 8080;

app.use(express.json());
app.use("/api/leads", leadRoutes);



main()
  .then(() => {
    console.log("DB connected");
  })
  .catch((e) => {
    console.log("DB connection error:", e);
  });

async function main() {
  await mongoose.connect(dbUrl);
}



app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
