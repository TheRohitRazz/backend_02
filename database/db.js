import mongoose from "mongoose";
export const connectDB = async () => {
    mongoose.connect(process.env.MONGO_URI, {
        dbName: "MERN_STACK_01"
    }).then(()=>{
        console.log("database connected successfully.");
        
    }).catch((err)=>{
        console.log("Error connecting to database.");
        
    });
};