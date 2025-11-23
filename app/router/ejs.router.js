const ejsRouter = require("express").Router();

const AllEjsController = require("../controller/ejsproduct.controller");

ejsRouter.get("/auth/register", AllEjsController.register);
ejsRouter.get("/auth/login", AllEjsController.login);

module.exports = ejsRouter;
