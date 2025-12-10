import ProfileInfo from "../models/ProfileInfo.js";

export const saveProfileInfo = async (req, res) => {
  try {
    const data = req.body;

    console.log("RECEIVED BODY:", data.livePhoto?.length, "bytes");

    const profile = await ProfileInfo.create({
      name: data.name,
      accno: data.accno,
      income: data.income,
      turnover: data.turnover,
      phno: data.phno,
      email: data.email,
      branch: data.branch,
      city: data.city,

      // ⭐ IMPORTANT: Store Live Photo
      livePhoto: data.livePhoto,
    });

    res.status(200).json({
      success: true,
      message: "Personal info saved successfully",
      profileId: profile._id,
    });

  } catch (error) {
    console.error("SAVE ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



export const getProfileInfo = async(req,res)=>{
    try{
        
        const data = await ProfileInfo.find();
        return res.status(200).json({data});
        

    }
    catch(e){
        console.log(e);
        return res.status(500).json({msg : "internal server error"});
    }
}

//get info by account no.
export const getProfileByAcc = async(req,res)=>{
    try{
        const {accno} = req.body
        const data = await ProfileInfo.find({accno:accno});
        return res.status(200).json({data});
        

    }
    catch(e){
        console.log(e);
        return res.status(500).json({msg : "internal server error"});
    }
}