import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { MainLayout } from "@/components/layout/MainLayout";
import { DocumentUploadCard } from "@/components/ui/DocumentUploadCard";
import { Building2, FileCode, Users } from "lucide-react";
import { SERVER_URL } from "../utils/server";

export default function BusinessInfo() {
  const navigate = useNavigate();

  // Store uploaded file URLs
  const [bizDocs, setBizDocs] = useState({
    brc: "",
    cin: "",
    lsd: "",
  });

  const [isPrivateLtd, setIsPrivateLtd] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle file uploads from DocumentUploadCard
  const handleFileSelect = (field, url) => {
    setBizDocs((prev) => ({ ...prev, [field]: url }));
  };

  // Required fields
  const allRequiredUploaded =
    bizDocs.brc &&
    bizDocs.cin &&
    (!isPrivateLtd || bizDocs.lsd); // lsd required ONLY if Pvt Ltd

  const handleNext = async () => {
    try {
      setLoading(true);

      const userID = localStorage.getItem("userID");

      const response = await axios.post(
        `${SERVER_URL}/businessdocs/${userID}`,
        { bizDocs, isPrivateLtd },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("✔ Business Info Saved:", response.data);
      navigate("/apply/feedback");

    } catch (error) {
      console.error("❌ Failed to save business info:", error);
      alert("Something went wrong! Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="p-8 max-w-4xl animate-fade-in">
        <h1 className="text-3xl font-bold mb-2">Business Information</h1>
        <p className="text-muted-foreground mb-8">
          Please upload the following documents to verify your business information.
        </p>

        {/* MAIN DOCUMENTS */}
        <div className="space-y-4 mb-6">
          <DocumentUploadCard
            icon={<Building2 className="w-5 h-5" />}
            title="Business Registration Certificate"
            description="PDF, PNG, JPG accepted. Max 5MB"
            required={true}
            onFileSelect={(url) => handleFileSelect("brc", url)}
          />

          <DocumentUploadCard
            icon={<FileCode className="w-5 h-5" />}
            title="CIN Document"
            description="Required if your business is registered with the MCA."
            required={true}
            onFileSelect={(url) => handleFileSelect("cin", url)}
          />
        </div>

        {/* PRIVATE LTD CHECK */}
        <div className="hdfc-card p-6 mb-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isPrivateLtd}
              onChange={(e) => setIsPrivateLtd(e.target.checked)}
              className="w-5 h-5 rounded border-border text-primary"
            />
            <span className="font-medium">Is your business a Private Limited Company?</span>
          </label>

          {isPrivateLtd && (
            <div className="mt-6 animate-fade-in">
              <DocumentUploadCard
                icon={<Users className="w-5 h-5" />}
                title="List of Directors"
                description="Please upload the official list of all company directors."
                required={true}
                onFileSelect={(url) => handleFileSelect("lsd", url)}
              />
            </div>
          )}
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate("/apply/income")}
            className="hdfc-btn-ghost"
          >
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!allRequiredUploaded || loading}
            className="hdfc-btn-ember disabled:opacity-50"
          >
            {loading ? "Saving..." : "Next"}
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
