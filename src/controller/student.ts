import { IStudent } from "../entities/IStudent";
import { NextFunction, Request, Response } from "express";
import studentService from "../services/studentService";

class Student {
  private static instance: Student;
  public static getInstance(): Student {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  public getStudent = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req?.query?.page as string);
      const limit = parseInt(req?.query?.limit as string);
      const skip = (page - 1) * limit;
      const student = await studentService.getStudent(page, limit);

      return res.status(200).json({
        message: "student",
        student: student,
      });
    } catch (error) {
      throw error;
    }
  };

  public addStudent = async (req: Request, res: Response) => {
    try {
      const postStudent = await studentService.addStudent(req.body);
      return res.status(200).json({
        message: "student",
        student: postStudent,
      });
    } catch (error) {
      throw error;
    }
  };

  public getStudentById = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const student = await studentService.getStudentById(id);
      return student;
    } catch (error) {
      throw error;
    }
  };

  public updateStudentById = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const body = req.body;
      const student = await studentService.updateStudentById(id, body);
      return student;
    } catch (error) {
      throw error;
    }
  };

  public deleteStudentById = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const student = await studentService.deleteStudentById(id);
      return student;
    } catch (error) {
      throw error;
    }
  };

  public studentRange = async (req: Request, res: Response) => {
    try {
        const minAge = req.query.minAge as string;
        const maxAge = req.query.maxAge as string;
      const student = await studentService.studentRange(minAge,maxAge)
      return student;
    } catch (error) {
      throw error;
    }
  };
}

export default Student.getInstance();
