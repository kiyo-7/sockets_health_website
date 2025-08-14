import mongoose from "mongoose";

const nurseSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },  // 'users' for the collection name
    name: { type: String, required: true },
    family_name: { type: String, required: true },
    phone: { type: String },
    category: { type: String, required: true }, 
    address: { type: String }, 
    image_path: { type: String }
});

export default mongoose.model("nurses", nurseSchema);
