const Jobs = require("../models/jobsModal");
// Createa a job
const createJob = async (req, res) => {
    const {
        title,
        company,
        location,
        jobType,
        experienceLevel,
        deadline,
        salaryRange,
        minSalary,
        maxSalary,
        description,
        requirements,
        responsibilities,
        benefits,
        companyDescription,
        contact,
        createdAt,
    } = req.body;

    const newJob = {
        title,
        company,
        location,
        jobType,
        experienceLevel,
        deadline,
        salaryRange,
        minSalary,
        maxSalary,
        description,
        requirements,
        responsibilities,
        benefits,
        companyDescription,
        contact,
        createdAt,
    };
    try {
        const job = await Jobs.create(newJob);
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

module.exports = { createJob, getAllJobs };
