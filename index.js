const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model");
const productRoute = require("./routes/product.route");
const app = express();

//middlewares
//to send and parse json data
app.use(express.json());
//to send form-data
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello From Node API call ");
});

// app.post("/test", (req, res) => {
//   console.log(req.body);
//   res.send(req.body);
// });

mongoose
  .connect(
    "mongodb+srv://rishabh7:W2P3IGtAFKBZ45m5@backenddb.ha46ikf.mongodb.net/Node-API?appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to database!");
    app.listen(3000, () => {
      console.log("Sever is running on port 3000 ");
    });
  })
  .catch((error) => {
    console.log("Connection Failed", error);
  });
