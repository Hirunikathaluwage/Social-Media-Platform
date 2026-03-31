import jwt from "jsonwebtoken";
import { SECRET_KEY } from "../middleware/auth.middleware.js";

// temporary in-memory users
const users = [];

export const registerUser = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required." });
  }

  const existingUser = users.find((user) => user.username === username);

  if (existingUser) {
    return res.status(409).json({ message: "User already exists." });
  }

  const newUser = {
    id: users.length + 1,
    username,
    password,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: newUser.id,
      username: newUser.username,
    },
  });
};

export const loginUser = (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid username or password." });
  }

  const token = jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, {
    expiresIn: "1h",
  });

  res.status(200).json({
    message: "Login successful",
    token,
  });
};

export const getAllUsers = (req, res) => {
  const safeUsers = users.map((user) => ({
    id: user.id,
    username: user.username,
  }));

  res.status(200).json(safeUsers);
};
