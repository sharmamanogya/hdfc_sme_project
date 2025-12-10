import mongoose from "mongoose";

const incomeDocSchema = new mongoose.Schema({
  profileID: { type: mongoose.Schema.Types.ObjectId, ref: "Profile_info" },
  pnl: { type: String, require: true },
  balsh: { type: String, require: true },
  itr: { type: String, require: true },
  bankst: { type: String, require: true },
});

const incomeDocs = mongoose.model("Income_Docs", incomeDocSchema);

export default incomeDocs;
