const express = require("express");
const mango = require("mongoose");
const cors = require("cors");
const Dashbordmodel = require("./model");

const app = express();
app.use(express.json());
app.use(cors());
mango.connect("mongodb://localhost:27017/Dashbord").then(() => {
  console.log("Sucess Connected");
});

app.post("/create/dashbord", async (req, res) => {
  const NewDashbord = Dashbordmodel(req.body);
  const SaveData = await NewDashbord.save();
  if (NewDashbord) {
    res.send(SaveData);
  }
});
app.get("/read/dashbord", async (req, res) => {
  const ReadDashbord = await Dashbordmodel.find();
  if (ReadDashbord) {
    res.send(ReadDashbord);
  }
});

//read single data
app.get("/readsingle/:id", async (req, res) => {
  const Readsingle = await Dashbordmodel.findById({ _id: req.params.id });
  if (Readsingle) {
    res.send(Readsingle);
  }
});

app.put("/update/dashbor/:id", async (req, res) => {
  const UpdataData = await Dashbordmodel.updateOne(
    { _id: req.params.id },
    { $set: req.body }
  );
  if (UpdataData) {
    res.send("Sucess Data");
  }
});

app.delete("delete/dashbord/:id", async (req, res) => {
  const DeleteDash = await Dashbordmodel.deleteOne({ _id: req.params.id });
  if (DeleteDash) {
    res.send("Sucess Delete");
  }
});
app.listen(8000, () => console.log("Server is runnig with port 8000"));
