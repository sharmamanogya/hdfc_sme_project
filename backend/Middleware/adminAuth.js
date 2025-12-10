import jwt from "jsonwebtoken";

export const adminAuth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    jwt.verify(token, "SECRET_KEY");
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid Token" });
  }
};
