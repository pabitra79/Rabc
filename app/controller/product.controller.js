const Product = require("../model/product.model");

class ProductController {
  async addproduct(req, res) {
    try {
      const { name, price, details } = req.body;

      await Product.create({ name, price, details });

      res.redirect("/list");
    } catch (error) {
      res.status(500).send("Internal Server Error");
    }
  }

  async update(req, res) {
    const { name, price, details } = req.body;

    await Product.findByIdAndUpdate(req.params.id, { name, price, details });

    res.redirect("/list");
  }

  async delete(req, res) {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/list");
  }
}

module.exports = new ProductController();
