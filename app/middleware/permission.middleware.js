const roles = {
  admin: ["create_record", "read_record", "update_record", "delete_record"],
  manager: ["create_record", "read_record", "update_record"],
  employee: ["create_record", "read_record"],
};

function checkPermission(requiredPermission) {
  return (req, res, next) => {
    const userRole = req.user.role;

    if (!userRole) {
      return res.status(403).json({ message: "Role not found in token" });
    }

    const permissions = roles[userRole] || [];

    if (!permissions.includes(requiredPermission)) {
      return res.status(403).json({
        message: "Access Denied. You do not have permission.",
      });
    }

    next();
  };
}

module.exports = checkPermission;
