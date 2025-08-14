import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    name: { type: String, required: true },
    family_name: { type: String, required: true },
    category: { type: String, required: true },
    phone: { type: String, required: true },
    image_path: { type: String }
});

export default mongoose.model("Doctor", doctorSchema);
