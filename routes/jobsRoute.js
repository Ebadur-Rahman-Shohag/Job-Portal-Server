const express = require("express");
const { createJob, getAllJobs } = require("../controllers/jobsController");

const router = express.Router();

router.route("/").get(getAllJobs).post(createJob);

module.exports = router;
