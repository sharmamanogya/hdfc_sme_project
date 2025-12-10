import mongoose from "mongoose";

const kycDocSchema = new mongoose.Schema({
  profileID: { type: mongoose.Schema.Types.ObjectId, ref: "Profile_info" },
  pancard: { type: String, require: true },
  businesspancard: { type: String, require: true },
  aadhar: { type: String, require: true },
  addressproof: { type: String, require: true },
});

const kycDocs = mongoose.model("KYC_Docs", kycDocSchema);

export default kycDocs;
