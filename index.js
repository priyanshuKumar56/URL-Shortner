const express = require("express");
const app = express();
const port = 5001;
app.use(express.json());
const path = require("path");
const cookieparser = require("cookie-parser");

// const { loginrestricedperm, checkAuth } = require("./middleware/auth");
const { checkforAuthoriztion, restictTo } = require("./middleware/auth");

const UrlRouter = require("./Routes/R_url");
const UserRoute = require("./Routes/R_user");
app.use(checkforAuthoriztion);
const URL = require("./models/M_url");
const pageUrl_R = require("./staticPage/PageUrl_R");
// ejs connect
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false }));

app.use(cookieparser());

const { connectDB } = require("./conection/conectiontodb");
connectDB("mongodb://127.0.0.1:27017/short-url").then(() => {
  console.log("Connected to MongoDB");
});
app.use("/user", UserRoute);
app.use("/url", checkforAuthoriztion, restictTo(["NORMAL"]), UrlRouter);
app.use("/", pageUrl_R);

app.use("/url/:shortId", async (req, res) => {
  const shortUrlId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    {
      shortUrlId: shortUrlId,
    },
    {
      $push: {
        visit: {
          timestamp: Date.now(),
        },
      },
    },
    { new: true }
  );

  res.redirect(entry.originalUrl);
});

// listen port
app.listen(port, () => {
  console.log("Server is running on port 5000 http://localhost:5001");
});
