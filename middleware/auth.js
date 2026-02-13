const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  let token = null;

  if (req.headers?.authorization) {
    token = req.headers.authorization.replace("Bearer ", "");
  } else {
    token = req.cookies?.session_token;
  }

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const secret = process.env.JWT_SECRET || "default-secret-key";
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
