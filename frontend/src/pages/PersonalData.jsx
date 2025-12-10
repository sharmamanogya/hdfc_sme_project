import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ApplicationLayout } from "@/components/layout/ApplicationLayout";
import { StepIndicator } from "@/components/ui/StepIndicator";
import { Rocket, TrendingUp, Clock, Camera, X } from "lucide-react";
import axios from "axios";
import { SERVER_URL } from "../utils/server";

export default function PersonalData() {
  const navigate = useNavigate();

  const [agreed, setAgreed] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    accno: "",
    income: "",
    turnover: "",
    phno: "",
    email: "",
    branch: "",
    city: "",
  });

  // --------------------- CAMERA OPEN ---------------------
  const openCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });

      streamRef.current = stream;
      setIsCameraOpen(true);
    } catch (err) {
      console.error("Camera error:", err);
      alert("Please allow camera permission.");
    }
  }, []);

  // --------------------- ATTACH STREAM AFTER VIDEO RENDERS ---------------------
  useEffect(() => {
    if (isCameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;

      videoRef.current.onloadedmetadata = () => {
        videoRef.current.play();
      };
    }
  }, [isCameraOpen]);

  // --------------------- CAPTURE PHOTO ---------------------
  const capturePhoto = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const photoData = canvas.toDataURL("image/jpeg");
    setCapturedImage(photoData);

    closeCamera();
  }, []);

  // --------------------- CLOSE CAMERA ---------------------
  const closeCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  }, []);

  // --------------------- INPUT HANDLER ---------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --------------------- SAVE PROFILE ---------------------
  const savePersonalInfo = async () => {
    try {
      const response = await axios.post(`${SERVER_URL}/profile`, {
        ...formData,
        livePhoto: capturedImage,
      });

      if (response.data.success) {
        localStorage.setItem("userID", response.data.profileId);
      }
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  // --------------------- SUBMIT ---------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreed) return alert("Please accept the Terms & Conditions.");
    if (!capturedImage) return alert("Please capture your live photograph.");

    await savePersonalInfo();
    navigate("/apply/kyc");
  };

  return (
    <ApplicationLayout>
      <div className="max-w-6xl mx-auto animate-fade-in">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT SIDE BENEFITS */}
          <div className="hdfc-card p-8 h-fit">
            <h2 className="text-2xl font-bold">Your Business Growth Starts Here.</h2>
            <p className="text-primary mb-8">
              Secure an SME loan with HDFC Bank and unlock your business potential.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Rocket className="w-5 h-5 text-primary" />, title: "Quick Approval", description: "Streamlined process for faster loan disbursal." },
                { icon: <TrendingUp className="w-5 h-5 text-primary" />, title: "Competitive Rates", description: "Attractive interest rates to support your growth." },
                { icon: <Clock className="w-5 h-5 text-primary" />, title: "Flexible Tenure", description: "Choose repayment terms that match your business needs." }
              ].map((b) => (
                <div key={b.title} className="flex gap-4">
                  {b.icon}
                  <div>
                    <h4 className="font-semibold">{b.title}</h4>
                    <p className="text-sm text-muted-foreground">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div>
            <StepIndicator currentStep={1} totalSteps={4} label="Personal Data" />

            <h1 className="text-3xl font-bold mb-2">Apply for an SME Loan</h1>
            <p className="text-primary mb-6">Step 1: Personal Details</p>


            <form onSubmit={handleSubmit} className="space-y-5">

              {/* INPUT FIELDS WITH PLACEHOLDERS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="hdfc-label">Full Name (as per bank records)</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    className="hdfc-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="hdfc-label">HDFC Account Number</label>
                  <input
                    type="text"
                    name="accno"
                    placeholder="Enter 14-digit account number"
                    className="hdfc-input"
                    value={formData.accno}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="hdfc-label">Annual Income</label>
                  <input
                    type="text"
                    name="income"
                    placeholder="e.g., 12,00,000"
                    className="hdfc-input"
                    value={formData.income}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="hdfc-label">Annual Business Turnover</label>
                  <input
                    type="text"
                    name="turnover"
                    placeholder="e.g., 50,00,000"
                    className="hdfc-input"
                    value={formData.turnover}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="hdfc-label">Registered Phone Number</label>
                  <input
                    type="tel"
                    name="phno"
                    placeholder="+91 98765 43210"
                    className="hdfc-input"
                    value={formData.phno}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="hdfc-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your.email@example.com"
                    className="hdfc-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="hdfc-label">Home Branch</label>
                  <input
                    type="text"
                    name="branch"
                    placeholder="e.g., Koramangala"
                    className="hdfc-input"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="hdfc-label">City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="e.g., Bangalore"
                    className="hdfc-input"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* LIVE PHOTO CAPTURE */}
              <div className="hdfc-card p-6">
                <label className="hdfc-label mb-3 block">Capture Live Photograph</label>

                {isCameraOpen ? (
                  <div className="space-y-4">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full max-w-md h-64 rounded-lg border bg-black"
                      style={{ objectFit: "cover" }}
                    />

                    <div className="flex gap-3">
                      <button type="button" onClick={capturePhoto} className="hdfc-btn-primary">
                        <Camera className="w-4 h-4 mr-2 inline" /> Capture
                      </button>

                      <button type="button" onClick={closeCamera} className="hdfc-btn-outline">
                        Cancel
                      </button>
                    </div>
                  </div>

                ) : capturedImage ? (
                  <div className="relative inline-block">
                    <img
                      src={capturedImage}
                      alt="Captured"
                      className="w-40 h-40 rounded-lg border object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => setCapturedImage(null)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                ) : (
                  <button type="button" onClick={openCamera} className="hdfc-btn-outline">
                    <Camera className="w-4 h-4 mr-2 inline" /> Open Camera
                  </button>
                )}
              </div>

              {/* TERMS */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 w-4 h-4"
                />
                <span>
                  I agree to the <a className="text-primary">Terms & Conditions</a> and{" "}
                  <a className="text-primary">Privacy Policy</a>.
                </span>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex items-center gap-4 pt-4">
                <button type="submit" className="hdfc-btn-ember">Next →</button>

                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Cancel Application
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </ApplicationLayout>
  );
}
