export const sendToken = (user, statusCode, message, res) => {
    const token = user.generateToken();

    // console.log("token",token);
    
    res.status(statusCode).cookie("token", token, {
        expires: new Date(
            Date.now() + process.env.TOKEN_EXPIRE * 24 * 60 * 60 * 1000
        ), httpOnly: true,
        secure: true,
        sameSite: "None"
    }).json({
        success: true,
        user,
        message,
        token
    });
};