import jwt from "jsonwebtoken";
import { catchAsyncErrors } from "./catchAsyncErrors.js";
import ErrorHandler from "./errorMiddlewares.js";
import { User } from "../models/userModel.js";

export const isAuthenticated = catchAsyncErrors(async (req, res, next) => {
    const { token } = req.cookies;
    if (!token) {
        return next(new ErrorHandler("User is not Authenticated.", 400))
    }
    const decodec = jwt.verify(token, process.env.JWT_SECRET_KEY);
    // console.log(decodec);
    req.user = await User.findById(decodec.id)
    next()
})


export const isAuthorized = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return next(new ErrorHandler(`User with this role ${req.user.role} not allowed to access resource`, 400))
        }

        next();
    }
}