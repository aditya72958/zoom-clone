import mongoose from 'mongoose';
import 'dotenv/config'
const db_url =process.env.db_URL;
const connection=async()=>{
  try{
    await mongoose.connect(
      db_url,
      {serverSelectionTimeoutMS: 5000},
    )
    console.log(`database successully connected`)
  }catch(err){
    throw new Error("database problem") ;
  }
};
export default connection;