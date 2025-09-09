const jwt = require("jsonwebtoken");
const secretId = "priyanshu567@#$localurl-shortner";
function setuser(user) {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      role: user.role,
    },
    secretId
  );
}
function getuser(token) {
  if (!token) {
    console.log("No token provided");
    return null;
  }

  try {
    return jwt.verify(token, secretId);
  } catch (err) {
    console.log("Token verification error:", err.message);
    return null;
  }
}
module.exports = {
  setuser,
  getuser,
};
