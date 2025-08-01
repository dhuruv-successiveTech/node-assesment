import { User } from "../models/auth";
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
class UserAuth {
  private static instance: UserAuth;
  public static getInstance(): UserAuth {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  public register = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    const isExist = await User.findOne({ email: email });
    if (isExist) {
      return res.status(409).json({
        success: false,
        message: "User alredy exists",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const data = new User({
      name: name,
      email: email,
      password: hashedPassword,
    });
    return res.status(201).json({
      success: true,
      message: "user created successfully",
    });
  };

  public login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const isExist = await User.findOne({ email: email });
    if (!isExist) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const isMatch = await bcrypt.compare(password,isExist.password)
    if(!isMatch){
        return res.status(401).json({
      success: true,
      message: "password do not match",
    });
    }
    const token = jwt.sign(
      { id: isExist._id, name: isExist.name },
      process.env.SECRET_KEY!,
      { expiresIn: "2d" }
    );
    return res.status(201).json({
      success: true,
      message: "user logged in successfully",
      token: token,
    });
  };
}

export default UserAuth.getInstance();
