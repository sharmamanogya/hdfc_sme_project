import express from "express"
import { getProfileByAcc, getProfileInfo, saveProfileInfo } from "../controllers/profileController.js"
import multer from "multer";
import path from "path";
import { getAllDataByAcc, getBusinessDByPID, getBusinessDocs, getIncomeDByPID, getIncomeDocs, getKycDByPID, getKycDocs, saveBusinessDocs, saveIncomeDocs, saveKycDocs } from "../controllers/uploadedFileController.js";

const router = express.Router()
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });


router.get("/",(req,res)=>{
    return res.status(200).json({msg:"hello from server"})
})

router.post("/profile",saveProfileInfo);
router.get("/profile", getProfileInfo);
router.post("/profileAcc", getProfileByAcc);

// router.post("/upload",upload.single("file"),async(req,res)=>{
//     const imagePath = req.file.path;
//     return res.status(200).json({imagePath})
// })



router.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

  const fileUrl = `/uploads/${req.file.filename}`;

  return res.status(200).json({ url: fileUrl });
});

router.post("/kycdocs/:userId",saveKycDocs)
router.get("/kycdocs",getKycDocs)
router.post("/kycdocsByPID",getKycDByPID)


router.post("/incomedocs/:userId",saveIncomeDocs)
router.get("/incomedocs",getIncomeDocs)
router.post("/incomedocsByPID",getIncomeDByPID)

router.post("/businessdocs/:userId",saveBusinessDocs)
router.get("/businessdocs",getBusinessDocs)
router.post("/businessdocsByPID",getBusinessDByPID)


router.post("/getAllData",getAllDataByAcc)




export default router;