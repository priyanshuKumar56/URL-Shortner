const User = require("../models/M_user");
const { v4: uuidv4 } = require("uuid");
const { setuser } = require("../service/auth");

async function handlepostNewUser(req, res) {
  const { name, email, password } = req.body;
  await User.create({
    name: name,
    email: email,
    password: password,
  });
  return res.redirect("/");
}
async function handlepostloginUser(req, res) {
  const { email, password } = req.body;
  const userDetail = await User.findOne({ email, password });

  if (!userDetail)
    return res.status(401).send({ message: "Invalid email or password" });

  const token = setuser(userDetail);
  // by the help of cookies
  res.cookie("uid", token);

  return res.redirect("/");
  // by the help of headers
  // return res.json({ token });
}

module.exports = {
  handlepostNewUser,
  handlepostloginUser,
};
