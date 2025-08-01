import express from "express";
import authMid from "../middleware/auth";
import student from "../controller/student";

const studentRoute = express.Router();

studentRoute.get("/",authMid.auth,student.getStudent)
studentRoute.get("/:id",authMid.auth,student.addStudent)
studentRoute.get("/:id",authMid.auth,student.deleteStudentById)
studentRoute.get("/:id",authMid.auth,student.getStudentById)
studentRoute.get("/:id",authMid.auth,student.updateStudentById)
studentRoute.get("/",authMid.auth,student.studentRange)




export default studentRoute