import mongoose from "mongoose";

const relationSchema = new mongoose.Schema({
    id_doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    id_patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true }
});

export default mongoose.model("RelationDP", relationSchema);
