import express from "express";
import authMid from "../middleware/auth";
import student from "../controller/student";

const studentRoute = express.Router();

studentRoute.get("/", authMid.auth, student.getStudent);
studentRoute.post("/", authMid.auth, student.addStudent);
studentRoute.post("/:id", authMid.auth, student.deleteStudentById);
studentRoute.post("/:id", authMid.auth, student.getStudentById);
studentRoute.post("/:id", authMid.auth, student.updateStudentById);
studentRoute.post("/", authMid.auth, student.studentRange);

export default studentRoute;
