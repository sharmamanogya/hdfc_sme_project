import KycDocs from "../models/kyc_docs.js";
import IncomeDocs from "../models/income_Docs.js";
import BusinessDocs from "../models/business_Docs.js";
import ProfileInfo from "../models/ProfileInfo.js";


//kyc docs
export const saveKycDocs = async(req,res) =>{

    try {
    const userId = req.params.userId;
    const data = req.body;
    console.log(data) // { pan: "...", aadhaar: "...", address: "...", photo: "..." }


    const mappedData = {
      pancard: data.pan,
      aadhar: data.aadhaar,
      addressproof: data.address,
      photo: data.photo
    };

    const updated = await ProfileInfo.findByIdAndUpdate(
      userId,
      { $set: { kycDocs: data.kycDocs } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "User profile not found" });
    }

    return res.status(200).json({
      msg: "KYC updated successfully",
      kyc: updated.kycDocs,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
}




export const getKycDocs = async(req,res) => {
    const KYCDocument = await KycDocs.find();
    return res.status(200).json({KYCDocument});



}


//get through profile id for kyc docs
export const getKycDByPID = async(req,res)=>{
    try{
        const {profileID} = req.body
        const data = await KycDocs.find({profileID:profileID});
        return res.status(200).json({data});
        

    }
    catch(e){
        console.log(e);
        return res.status(500).json({msg : "internal server error"});
    }
}















//income docs
export const saveIncomeDocs = async (req, res) => {
  try {
    const userId = req.params.userId; // get user ID from URL
    const data = req.body; // { pnl: "...", balsh: "...", itr: "...", bankst: "..." }

    // Update existing user's incomeDocs field
    const updated = await ProfileInfo.findByIdAndUpdate(
      userId,
      { $set: { incomeDocs: data.incomeDocs } }, // save files inside incomeDocs
      { new: true } // return the updated document
    );

    if (!updated) {
      return res.status(404).json({ msg: "User profile not found" });
    }

    return res.status(200).json({
      msg: "Income documents updated successfully",
      incomeDocs: updated.incomeDocs,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
};





export const getIncomeDocs = async(req,res) => {
    const incomeD = await IncomeDocs.find();
    return res.status(200).json({incomeD});



}

//get through profile id for Income docs
export const getIncomeDByPID = async(req,res)=>{
    try{
        const {profileID} = req.body
        const data = await IncomeDocs.find({profileID:profileID});
        return res.status(200).json({data});
        

    }
    catch(e){
        console.log(e);
        return res.status(500).json({msg : "internal server error"});
    }
}













//business docs
export const saveBusinessDocs = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { bizDocs, isPrivateLtd } = req.body;

    if (!bizDocs) {
      return res.status(400).json({ msg: "Business documents missing" });
    }

    // Update the user's profile with business docs
    const updated = await ProfileInfo.findByIdAndUpdate(
      userId,
      {
        $set: {
          businessDocs: bizDocs,
          isPrivateLtd: isPrivateLtd,
        },
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "User not found" });
    }

    return res.status(200).json({
      msg: "Business docs saved successfully",
      businessDocs: updated.businessDocs,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Internal server error" });
  }
};





export const getBusinessDocs = async(req,res) => {
    const businessD = await BusinessDocs.find();
    return res.status(200).json({businessD});



}

//get through profile id for business docs
export const getBusinessDByPID = async(req,res)=>{
    try{
        const {profileID} = req.body
        const data = await BusinessDocs.find({profileID:profileID});
        return res.status(200).json({data});
        

    }
    catch(e){
        console.log(e);
        return res.status(500).json({msg : "internal server error"});
    }
}






//get all data altogether
export const getAllDataByAcc = async(req,res)=>{
    try{
        const {accno} = req.body
        const data = await ProfileInfo.find({accno:accno});
        const kycDocs = await KycDocs.find({profileID:data[0]._id});
        const incomeDocs = await IncomeDocs.find({profileID:data[0]._id});
        const businessDocs = await BusinessDocs.find({profileID:data[0]._id});
        return res.status(200).json({data,kycDocs,incomeDocs,businessDocs});
        

    }
    catch(e){
        console.log(e);
        return res.status(500).json({msg : "internal server error"});
    }
}
