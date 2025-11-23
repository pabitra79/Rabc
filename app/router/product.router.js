const express = require("express");
const productRouter = express.Router();
const AllEjsProductController = require("../controller/ejsproduct.controller");

const productController = require("../controller/product.controller");
const authMiddleware = require("../middleware/auth.middleware");
const checkPermission = require("../middleware/permission.middleware");

productRouter.get(
  "/create",
  authMiddleware,
  checkPermission("create_record"),
  AllEjsProductController.create
);
productRouter.get(
  "/list",
  authMiddleware,
  checkPermission("read_record"),
  AllEjsProductController.list
);
productRouter.get(
  "/edit/:id",
  authMiddleware,
  checkPermission("update_record"),
  AllEjsProductController.edit
);

productRouter.post(
  "/add/product",
  authMiddleware,
  checkPermission("create_record"),
  productController.addproduct
);

productRouter.post(
  "/products/update/:id",
  authMiddleware,
  checkPermission("update_record"),
  productController.update
);

productRouter.get(
  "/products/delete/:id",
  authMiddleware,
  checkPermission("delete_record"),
  productController.delete
);

module.exports = productRouter;
