const mongoose = require("mongoose");

const jobsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    company: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    jobType: {
        type: String,
        required: true,
    },
    experienceLevel: {
        type: String,
        required: true,
    },
    deadline: {
        type: Date,
        required: true,
    },
    salaryRange: {
        type: String,
        required: true,
    },
    minSalary: {
        type: Number,
        required: true,
    },
    maxSalary: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    requirements: {
        type: String,
        required: true,
    },
    responsibilities: {
        type: String,
        required: true,
    },
    benefits: {
        type: String,
        required: true,
    },
    companyDescription: {
        type: String,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Jobs = mongoose.model("jobs", jobsSchema);
module.exports = Jobs;