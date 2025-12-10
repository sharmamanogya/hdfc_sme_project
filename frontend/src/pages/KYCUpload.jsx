import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { MainLayout } from "@/components/layout/MainLayout";
import { DocumentUploadCard } from "@/components/ui/DocumentUploadCard";
import { CreditCard, Fingerprint, MapPin, User } from "lucide-react";
import { SERVER_URL } from "../utils/server";

const documents = [
  {
    id: "pancard",
    icon: <CreditCard className="w-5 h-5" />,
    title: "PAN Card",
    description: "Accepted formats: PDF, JPG, PNG. Max size: 5MB.",
    required: true,
  },
  {
    id: "aadhar",
    icon: <Fingerprint className="w-5 h-5" />,
    title: "Aadhaar Card",
    description: "Accepted formats: PDF, JPG, PNG. Max size: 5MB.",
    required: true,
  },
  {
    id: "addressproof",
    icon: <MapPin className="w-5 h-5" />,
    title: "Address Proof",
    description: "Utility bill, Passport, etc. Max size: 5MB.",
    required: true,
  },
  {
    id: "businesspancard",
    icon: <User className="w-5 h-5" />,
    title: "businesspancard",
    description: "Recent passport-sized photo. Max size: 2MB.",
    required: true,
  },
];

export default function KYCUpload() {
  const navigate = useNavigate();

  // Stores URLs like:
  // { pan: "...", aadhaar: "...", address: "...", photo: "..." }
  const [kycDocs, setKycDocs] = useState({});
  const [loading, setLoading] = useState(false);

  const handleFileSelect = (docId, fileUrl) => {
    setKycDocs((prev) => ({ ...prev, [docId]: fileUrl }));
  };

  const allRequiredUploaded = documents.every(
    (doc) => !doc.required || kycDocs[doc.id]
  );

  const handleNext = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        `${SERVER_URL}/kycdocs/${localStorage.getItem("userID")}`,
        {
          kycDocs: kycDocs, // ⭐ send inside one object
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log("✔ KYC Saved:", response.data);
      navigate("/apply/income");
    } catch (error) {
      console.error("❌ Failed to save KYC docs:", error);
      alert("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="p-8 max-w-4xl animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          KYC Document Upload
        </h1>
        <p className="text-muted-foreground mb-8">
          Please upload the following documents to complete your KYC
          verification.
        </p>

        <div className="space-y-4 mb-8">
          {documents.map((doc) => (
            <DocumentUploadCard
              key={doc.id}
              icon={doc.icon}
              title={doc.title}
              description={doc.description}
              required={doc.required}
              onFileSelect={(fileUrl) => handleFileSelect(doc.id, fileUrl)}
            />
          ))}
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleNext}
            disabled={!allRequiredUploaded || loading}
            className="hdfc-btn-ember disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Uploading..." : "Next"}
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
