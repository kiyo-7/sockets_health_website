import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },  
    name: { type: String, required: true },
    family_name: { type: String, required: true },
    category: { type: String }, 
    birthday: { type: Date, required: true },
    phone: { type: String },
    address: { type: String },
    image_path: { type: String }
});

export default mongoose.model("Patient", patientSchema);
