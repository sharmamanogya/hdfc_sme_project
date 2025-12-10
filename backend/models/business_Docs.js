import mongoose from "mongoose";

const businessDocSchema = new mongoose.Schema({
  profileID: { type: mongoose.Schema.Types.ObjectId, ref: "Profile_info" },
  brc: { type: String, require: true },
  cin: { type: String, require: true },
  lsd: { type: String },
});

const businessDocs = mongoose.model("Business_Docs", businessDocSchema);

export default businessDocs;
