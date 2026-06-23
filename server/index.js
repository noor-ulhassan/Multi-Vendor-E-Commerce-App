import express from "express";
import dotenv from "dotenv";
import dbConnect from "../server/database/db.js";

dotenv.config();
dbConnect();

const app = express();
const PORT = process.env.PORT;

app.get("/", (req, res) => {
  res.send("Server is Working");
});

app.listen(PORT, () => {
  console.log(`Server is Listening on ${PORT}`);
});
