const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

const filePath = path.join(__dirname, "Data", "users.json");

function getUsers() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}

// Home API
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Project 2 Backend API" });
});

// GET All Users
app.get("/users", (req, res) => {
  const users = getUsers();
  res.json(users);
});

// POST User
app.post("/users", (req, res) => {
  const users = getUsers();

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and Email are required",
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
  };

  users.push(newUser);

  saveUsers(users);

  res.status(201).json({
    message: "User Added Successfully",
    user: newUser,
  });
});
// UPDATE USER
app.put("/users/:id", (req, res) => {
  const users = getUsers();
  const id = parseInt(req.params.id);

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  saveUsers(users);

  res.json({
    message: "User Updated Successfully",
    user,
  });
});
// DELETE USER
app.delete("/users/:id", (req, res) => {
  let users = getUsers();
  const id = parseInt(req.params.id);

  const filteredUsers = users.filter((u) => u.id !== id);

  if (filteredUsers.length === users.length) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  saveUsers(filteredUsers);

  res.json({
    message: "User Deleted Successfully",
  });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
