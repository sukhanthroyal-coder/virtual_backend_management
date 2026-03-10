const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { users } = require("../models/dataStore");
const { v4: uuidv4 } = require("uuid");

const SECRET = "mysecretkey";

exports.register = async (req, res) => {

 const { email, password, role } = req.body;

 const hashedPassword = await bcrypt.hash(password, 10);

 const user = {
   id: uuidv4(),
   email,
   password: hashedPassword,
   role: role || "attendee"
 };

 users.push(user);

 res.json({ message: "User registered successfully" });
};

exports.login = async (req, res) => {

 const { email, password } = req.body;

 const user = users.find(u => u.email === email);

 if (!user)
   return res.status(404).json({ message: "User not found" });

 const valid = await bcrypt.compare(password, user.password);

 if (!valid)
   return res.status(401).json({ message: "Invalid password" });

 const token = jwt.sign(
   { id: user.id, role: user.role },
   SECRET,
   { expiresIn: "1h" }
 );

 res.json({ token });
};