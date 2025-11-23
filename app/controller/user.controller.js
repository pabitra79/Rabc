const UserModel = require("../model/role.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const RoleModel = require("../model/auth.model");

class AllUserController {
  async register(req, res) {
    try {
      const { name, email, password, role } = req.body;

      // check existing email
      const existUser = await UserModel.findOne({ email });
      if (existUser) {
        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }

      const roleData = await RoleModel.findOne({ name: role });
      if (!roleData) {
        return res.status(404).json({
          success: false,
          message: "Invalid role",
        });
      }

      // hash password
      const hashPassword = await bcrypt.hash(password, 10);

      const newUser = await UserModel.create({
        name,
        email,
        password: hashPassword,
        role: roleData._id,
      });

      res.redirect("/auth/login");
      // res.status(201).json({
      //     success: true,
      //     message: "User registered successfully",
      //     data: newUser
      // });
    } catch (error) {
      console.error("Register Error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      const user = await UserModel.findOne({ email }).populate("role");

      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(400).json({ message: "Wrong password" });
      }

      // JWT token
      const token = jwt.sign(
        {
          id: user._id,
          role: user.role.name,
          permissions: user.role.permissions,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.cookie("authToken", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      });

      res.redirect("/create");

      // res.status(200).json({
      //     message: "Login success",
      //     token,
      //     user
      // });
    } catch (error) {
      console.error("Login Error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async logout(req, res) {
    try {
      res.clearCookie("authToken");

      res.redirect("/auth/login");
    } catch (error) {
      console.error("Logout Error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
}

module.exports = new AllUserController();
