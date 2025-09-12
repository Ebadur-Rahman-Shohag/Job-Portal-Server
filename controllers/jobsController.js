const Jobs = require("../models/jobsModal");
// Createa a job
const createJob = async (req, res) => {
    const jobs = req.body;
    try {
        const job = await Jobs.create(jobs);
        res.status(201).json(job);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all the jobs
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Jobs.find();
        res.status(200).json(jobs);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get a single job
const getSingleJob = async (req, res) => {
    const id = req.params.id;
    try {
        const job = await Jobs.findById(id);
        res.status(200).json(job);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

module.exports = { createJob, getAllJobs, getSingleJob };
