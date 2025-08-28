// types/global.d.ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;


async function dbConnect() {
try{
    if(MONGODB_URI)
    (await mongoose.connect(MONGODB_URI)).isObjectIdOrHexString(()=>console.log("DB connected!!"));
    else
    console.log("Provide url in env file")    
}
catch(e){
    console.log("DB Not connected")
}
}
export default dbConnect;
