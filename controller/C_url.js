const shortid = require("shortid");
const URL = require("../models/M_url");
async function handlepostNewUrl(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "url is incrroct" });
  const shortUrlId = shortid();

  await URL.create({
    shortUrlId: shortUrlId,
    originalUrl: body.url,
    visit: [],
    createdBy: req.user._id,
  });
  return res.render("index", { id: shortUrlId });
}
async function handleGeturl(req, res) {
  const allusers = await URL.find({});

  return res.render("index", {
    urls: allusers,
  });
}
async function handlegetAnlaticsONE(req, res) {
  const shortUrlId = req.params.shortUrlId;

  const result = await URL.findOne({ shortUrlId });
  return res.json({ totalclicks: result.visit.length, anlatics: result.visit });
}
async function handleAnlatics(req, res) {
  const allusers = await URL.find({ createdBy: req.user._id });

  return res.render("anlatics.ejs", {
    details: allusers,
  });
}
module.exports = {
  handlepostNewUrl,
  handleGeturl,
  handlegetAnlaticsONE,
  handleAnlatics,
};
