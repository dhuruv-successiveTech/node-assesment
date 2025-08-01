import express from "express";
import user from "../controller/user";

const authRoute = express.Router();

authRoute.get("/login",user.login)
authRoute.get("/register",user.register)

export default authRoute
