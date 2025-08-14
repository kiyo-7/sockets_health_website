import mongoose from "mongoose";

const diagnoseSchema = new mongoose.Schema({
    id_patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    date: { type: Date, default: Date.now },
    heart_rate: { type: Number },
    temperature: { type: Number },
    o2_saturation: { type: Number }
});

export default mongoose.model("Diagnose", diagnoseSchema);
