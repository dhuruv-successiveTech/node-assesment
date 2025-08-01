import { IStudent } from "../entities/IStudent";
import { Student } from "../models/student";

class StudentService {
  private static instance: StudentService;
  public static getInstance(): StudentService {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  public getStudent = async (skip: number, limit: number) => {
    try {
      const student = await Student.find({})
        .skip(skip)
        .limit(limit)
        .sort({ name: 1 });

      return student;
    } catch (error) {
      throw error;
    }
  };

  public addStudent = async (studentData: IStudent) => {
    try {
      const postStudent = new Student({
        studentData,
      });
      return await postStudent.save();
    } catch (error) {
      throw error;
    }
  };

  public getStudentById = async (id: string) => {
    try {
      const student = await Student.findById(id);
      return student;
    } catch (error) {
      throw error;
    }
  };

  public updateStudentById = async (id: string, body: IStudent) => {
    try {
      const student = await Student.findByIdAndUpdate(id, body, { new: true });
      return student;
    } catch (error) {
      throw error;
    }
  };

  public deleteStudentById = async (id: string) => {
    try {
      const student = await Student.findByIdAndDelete(id);
      return student;
    } catch (error) {
      throw error;
    }
  };

  public studentRange = async (minAge: string, maxAge: string) => {
    try {
      const min = parseInt(minAge);
      const max = parseInt(maxAge);
      const student = await Student.find({
        $and: [{ age: { $gt: min } }, { age: { $lt: max } }],
      });
      return student;
    } catch (error) {
      throw error;
    }
  };
}

export default StudentService.getInstance();
