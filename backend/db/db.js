import mongoose from "mongoose";

const Connection = async (url)=>{
    try{
        await mongoose.connect(url)
        console.log("connection is successful")

    }
    catch(e){
        console.log("error while connecting",e)
    }
}

export default Connection;