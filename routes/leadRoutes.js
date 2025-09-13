const express = require("express");
const lead = require("../controllers/leadController.js");


const router = express.Router();



router.post("/",lead.create);

router.get("/",lead.get);



module.exports = router;
