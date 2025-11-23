const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  permissions: [
    {
      type: String,
    },
  ],
});

const RoleModel = mongoose.model("Role", roleSchema);

module.exports = RoleModel;
