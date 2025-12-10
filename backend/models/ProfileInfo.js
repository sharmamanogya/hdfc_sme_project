import mongoose from "mongoose";

const profileInfoSchema = new mongoose.Schema({
  // Step 1: Basic Profile Info
  name: { type: String },
  accno: { type: Number },
  income: { type: Number },
  turnover: { type: Number },
  phno: { type: Number },
  email: { type: String },
  branch: { type: String },
  city: { type: String },


  livePhoto: { type: String, default: "" },


  // Step 2: KYC Document URLs
  kycDocs: {
    pancard: { type: String, default: "" },
    businesspancard: { type: String, default: "" },
    aadhar: { type: String, default: "" },
    addressproof: { type: String, default: "" },
  },

  // Step 3: Business Document URLs
  businessDocs: {
    brc: { type: String, default: "" },
    cin: { type: String, default: "" },
    lsd: { type: String, default: "" },
  },

  // Step 4: Income Document URLs
  incomeDocs: {
    pnl: { type: String, default: "" },
    balsh: { type: String, default: "" },
    itr: { type: String, default: "" },
    bankst: { type: String, default: "" },
  },
}, { timestamps: true });

const ProfileInfo = mongoose.model("Profile_Info", profileInfoSchema);
export default ProfileInfo;
