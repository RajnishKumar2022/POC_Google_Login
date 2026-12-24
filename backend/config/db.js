import "dotenv/config"
import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL


if(!MONGODB_URL){
    console.log(`Please provide MONGODB_URL`);
    process.exit(1)
}
async function connectToMongoDBAtlas(params) {
    try {
        const connection = await mongoose.connect(MONGODB_URL)
        console.log(`MongoDB Connection successful... 😊`);
        
    } catch (error) {
        console.log(`MongoDB Connection failed... 😔 ${error}`);
        process.exit(1)
    }
}

export {
    connectToMongoDBAtlas
}