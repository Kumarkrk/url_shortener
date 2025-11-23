import mongoose from "mongoose";

const shortSchema = new mongoose.Schema({
    longUrl: String,
    shortCode: String,
    clicks: Number,
    lastClicked: Date,
});

export default mongoose.model("ShortURL", shortSchema);
