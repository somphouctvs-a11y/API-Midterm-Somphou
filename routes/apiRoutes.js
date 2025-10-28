const express = require("express");
const studentController = require("../controllers/studentController");
const apiRouter = express.Router();

apiRouter.get("/", studentController.handleGreeting);

apiRouter.get("/students", studentController.handleGetStudents);

module.exports = apiRouter;