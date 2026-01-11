const jwt = require("jsonwebtoken");
const userModel = require("../Modules/user");
const { adminmiddleware } = require("../../../yash/Node js/middleware/auth");
const { mongoose } = require("mongoose");
const userModule = require("../Modules/UserModule");
const UserValidator = require("../validator/UserValidator");

async function auth(req, res, next) {
  const token = req.cookies?.auth;

  if (!token) return res.redirect("/login");

  const verify = jwt.verify(token, process.env.JWT_SECRET);
  console.log(verify);

  if (!verify) return res.redirect("/login");
  const user = await userModel.findById(verify.id);

  if (!user) return res.redirect("/login");
  req.user = user;
  next();
}

function AdminMiddleware(req, res, next) {
  if (req.user.Role === "Admin") return next();
  return res.json("you are not admin");
}

async function tokenauth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModule.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("JWT verification failed:", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

async function AdminTokenAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("JWT verification failed:", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = { auth, AdminMiddleware, tokenauth, AdminTokenAuth  };
