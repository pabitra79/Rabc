require("dotenv").config();

const express = require("express");
const path = require("path");
const ejs = require("ejs");
const app = express();
const cookieParser = require("cookie-parser");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const createDefaultRoles = require("./app/middleware/role.middleware");
app.use(createDefaultRoles);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const DbConnection = require("./app/config/dbConfig");
DbConnection();
const ejsRouter = require("./app/router/ejs.router");
app.use(ejsRouter);

const userouter = require("./app/router/user.router");
app.use(userouter);

const productRouter = require("./app/router/product.router");
app.use(productRouter);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
