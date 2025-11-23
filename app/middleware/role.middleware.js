const RoleModel = require("../model/auth.model");

const createDefaultRoles = async (req, res, next) => {
  try {
    const existingRoles = await RoleModel.find();

    if (existingRoles.length === 0) {
      const defaultRoles = [
        {
          name: "admin",
          permissions: [
            "create_record",
            "read_record",
            "update_record",
            "delete_record",
          ],
        },
        {
          name: "manager",
          permissions: ["create_record", "read_record", "update_record"],
        },
        {
          name: "employee",
          permissions: ["create_record", "read_record"],
        },
      ];

      await RoleModel.insertMany(defaultRoles);
      console.log("Default roles created successfully");
    }

    next();
  } catch (error) {
    console.error("Role Creation Error:", error);
    next(error);
  }
};

module.exports = createDefaultRoles;
