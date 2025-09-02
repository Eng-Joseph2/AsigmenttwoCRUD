const mongo = require("mongoose");

const DashbordSchema = mongo.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  com: {
    type: String,
    required: true,
  },
});
module.exports = mongo.model("Dashbords", DashbordSchema);
