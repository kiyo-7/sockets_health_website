import mongoose from 'mongoose'


const notificationSchema = new mongoose.Schema({
    patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },  
    name: { type: String, required: true },
    family_name: { type: String, required: true },
    body:{type : String,required : true},
    category: { type: String, required: true },
    date: { type: Date, default: Date.now }

})

export default mongoose.model('notifications', notificationSchema);