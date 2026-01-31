import mongoose from "mongoose";

const dummySchema = mongoose.Schema({
    feildOne: { type: String, required: true, unique: true },
    feildTwo: { type: String, required: true },
    created_at: { type: Date, default: Date.now }
});

const __model_dummy = mongoose.model('CollectionName', dummySchema);
export default __model_dummy;