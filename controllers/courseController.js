const courseModel = require("../models/courseModel");

const handleGetCoruses = (req, res)=> {
    const courseData = courseModel.getAllcourses();
};

const courseController = {
    handleGetCoruses,
};
module.exports = courseController;