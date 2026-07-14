const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const methodOverride = require("method-override");
const path = require("path");

dotenv.config();

const app = express();


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log(err));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));


app.use(express.static(path.join(__dirname, "public")));


app.set("view engine", "ejs");


const contactRoutes = require("./routes/contactRoutes");
app.use("/", contactRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running at http://localhost:${PORT}`);
});