import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddlewares.js";
import { User } from "../models/userModel.js";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary"

export const getAllUsers = catchAsyncErrors(async (req, res, next) => {
    const users = await User.find({ accountVerified: true });
    res.status(200).json({
        success: true,
        users
    });
});


export const registerNewAdmin = catchAsyncErrors(async (req, res, next) => {
    if (!req.files || Object.keys(req.files).length === 0) {
        return next(new ErrorHandler("Admin avatar is required", 400))
    }
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return next(new ErrorHandler("Please fill all fields.", 400))
    }
    const isRegistered = await User.findOne({ email, accountVerified: true });

    if (isRegistered) {
        return next(new ErrorHandler("User already registered.", 400));
    }

    if (password.length < 8 || password.length > 16) {
        return next(new ErrorHandler("Password must be 8 and 16 characters long.", 8))
    }
    const { avatar } = req.files;


    const allowedFormates = ["image/png", "image/jpeg", "image/webp"];

    

    if (!allowedFormates.includes(avatar.mimetype)) {
        return next(new ErrorHandler("File formate not supported.", 400))
    }
    const hashedPassword = await bcrypt.hash(password, 10);


    const cloudinaryResponce = await cloudinary.uploader.upload(
        avatar.tempFilePath, {
        folder: "LIBRARY_MANAGEMENT_SYSTEM_ADMIN_AVATARS"
    }
    );

    if (!cloudinaryResponce || cloudinaryResponce.error) {
        console.error("Cloudnary error", cloudinaryResponce.error || "Unknown clodinary error.");
        return next(new ErrorHandler("Failed to upload avtar image to cloudinary.", 500))
    }

    const admin = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "Admin",
        accountVerified: true,
        avatar: {
            public_id: cloudinaryResponce.public_id,
            url: cloudinaryResponce.secure_url
        }
    });

    res.status(201).json({
        success: true,
        message: "Admin registered successfully.",
        admin
    })

})