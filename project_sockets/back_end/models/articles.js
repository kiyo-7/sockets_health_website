import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String },
    body: { type: String, required: true },
    date: { type: Date, default: Date.now },
    author: { type: String }
});

export default mongoose.model("Article", articleSchema);
