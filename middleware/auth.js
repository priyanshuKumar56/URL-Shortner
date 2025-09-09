// by the help of headders

const { getuser } = require("../service/auth");

function checkforAuthoriztion(req, res, next) {
  const uid = req.cookies?.uid;

  if (!uid) {
    return next();
  }

  const token = uid;
  const user = getuser(token);
  // console.log(user);
  req.user = user;
  next();
}

function restictTo(roles = []) {
  return function (req, res, next) {
    if (!req.user) return res.redirect("/login");
    if (!roles.includes(req.user.role)) {
      return res.status(403).end("Unauthorized");
    }
    return next();
  };
}
module.exports = { checkforAuthoriztion, restictTo };
// async function loginrestricedperm(req, res, Next) {
//   const uid = req.headers["authorization"];
//   console.log("uid", req.headers);
//   // Check if uid exists and starts with "Bearer "

//   if (!uid) {
//     return res.redirect("/login");
//   }
//   const token = uid.split("Bearer ")[1];
//   console.log(token);

//   const user = await getuser(token);
//   if (!user) {
//     return res.redirect("/login");
//   }

//   req.user = user;
//   Next();
// }

// async function checkAuth(req, res, Next) {
//   const uid = req.headers["authorization"];

//   // Check if uid exists and starts with "Bearer "

//   const token = uid.split("Bearer ")[1];
//   const user = await getuser(token);

//   req.user = user;
//   Next();
// }

// module.exports = {
//   loginrestricedperm,
//   checkAuth,
// };

//// by the help of cookies
// const { getuser } = require("../service/auth");

// async function loginrestricedperm(req, res, Next) {
//   const uid = req.cookies?.uid;
//   const user = await getuser(uid);
//   if (!uid) {
//     return res.redirect("/login");
//   }
//   if (!user) return res.redirect("/login");

//   req.user = user;
//   Next();
// }
// async function checkAuth(req, res, Next) {
//   const uid = req.cookies?.uid;
//   const user = await getuser(uid);

//   req.user = user;
//   Next();
// }

// module.exports = {
//   loginrestricedperm,
//   checkAuth,
// };
