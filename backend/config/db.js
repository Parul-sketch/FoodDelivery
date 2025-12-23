//It imports mongoose and connects to a MongoDB Atlas database.

import mongoose from "mongoose";
export const connectDB=async()=>{
   await mongoose.connect('mongodb+srv://firstfivefanbase_db_user:<uEBvP7IfKpMD84zC>@food-del.t1vu7ct.mongodb.net/?appName=Food-del').
   then(()=>console.log("DB connected"))
}
