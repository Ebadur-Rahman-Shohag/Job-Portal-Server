const express = require("express");
const { createJob, getAllJobs, getSingleJob } = require("../controllers/jobsController");

const router = express.Router();

router.route("/").get(getAllJobs).post(createJob);
router.route("/:id").get(getSingleJob);

module.exports = router;
