import jwt from "jsonwebtoken";

export const createToken = (userId) => {
  if (!process.env.JWT_SECRET || !process.env.JWT_EXPIRE) {
    throw new Error("Missing JWT environment configuration");
  }

  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};
