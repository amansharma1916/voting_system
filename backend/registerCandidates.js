import mongoose from "mongoose";
import { Schema } from "mongoose";

const candidateSchema = new Schema({
    candidateName: {type: String, required: true},
    partySymbol: {type: String, required: true},
    vote: {type: Number, default: 0}
})

const Candidate = mongoose.model('Candidate', candidateSchema)

export default Candidate;