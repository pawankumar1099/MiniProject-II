<<<<<<< HEAD
<<<<<<< Updated upstream
import mongoose from 'mongoose'

export const connectDB = async ()=>{
    try{
        const conn = await  mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected:${conn.connection.host}`);
    }catch(error){
        console.log(error.message);
        process.exit(1);
    }
}
=======

import mongoose from "mongoose";
import dns from "dns";

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
]);

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log("Error in connecting to MongoDB", error);
        process.exit(1);
    }
};
>>>>>>> Stashed changes
=======
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Error in connecting to MongoDB", error);
    process.exit(1); // 1 means failure
  }
};
>>>>>>> 260ce88a45ef7c16fb0948593bffec4cb19d3bd5
