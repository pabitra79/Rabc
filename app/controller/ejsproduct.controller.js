const Product = require("../model/product.model");

class AllEjsProductController {
  async create(req, res) {
    res.render("create", { user: req.user });
  }

  async list(req, res) {
    const products = await Product.find();
    res.render("list", { products });
  }

  async edit(req, res) {
    const product = await Product.findById(req.params.id);
    res.render("edit", { product });
  }
}

module.exports = new AllEjsProductController();
