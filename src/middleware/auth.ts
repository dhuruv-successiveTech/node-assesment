import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
class AuthMid {
  private static instance: AuthMid;
  public static getInstance(): AuthMid {
    if (!this.instance) {
      this.instance = new this();
    }
    return this.instance;
  }

  public auth = (
    req: Request ,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader && authHeader.split(" ")[1];
      if (!token) {
        return res.status(403).json({
          success: false,
          message: "not token found",
        });
      }
      const decoded = jwt.verify(token, process.env.SECRET_KEY!);
      req.user = decoded;
      next();
    } catch (error) {
        return res.status(403).json({
            success:false,
            message:"user unauthorised"
        })
    }
  };
}

export default AuthMid.getInstance();
