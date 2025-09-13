const mongoose = require("mongoose");
const lead = require("../models/lead.js")
const initData = require("./data.js");

const dbUrl = "mongodb://127.0.0.1:27017/leadsdb";

async function initDB() {
  try {
    await mongoose.connect(dbUrl);
    console.log("db connected");
    await lead.deleteMany({});

    const dataToInsert = initData.data.map(obj => ({
      ...obj,
      owner: '6606423fd4b7ebd8ad6efbc1'
    }));

    await lead.insertMany(dataToInsert);
    console.log("data initialized");

  } 
    catch (err) {
        console.error("db error:", err);
    }
}

initDB();
