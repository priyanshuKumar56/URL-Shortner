const mongoose = require("mongoose");

const UrlSchema = mongoose.Schema(
  {
    shortUrlId: {
      type: String,
      required: true,
    },
    originalUrl: {
      type: String,
      required: true,
    },
    visit: [{ timestamp: { type: Date } }],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
  },
  { timestamps: true }
);

const URL = mongoose.model("url", UrlSchema);
module.exports = URL;
