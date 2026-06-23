const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(

  {
    companyName: {
      type: String,
      default: ""
    },
    industry: {
      type: String,
      default: ""
    },
    tone: {
      type: String,
      enum: ["formal", "modern", "friendly"],
      default: "formal"
    },
    name: {
      type: String,
      required: true,
    },
    
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);