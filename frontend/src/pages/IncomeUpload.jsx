import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { MainLayout } from "@/components/layout/MainLayout";
import { DocumentUploadCard } from "@/components/ui/DocumentUploadCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { FileText, FileSpreadsheet, Receipt, Building } from "lucide-react";
import { SERVER_URL } from "../utils/server";

const documents = [
  {
    id: "pnl",
    icon: <FileText className="w-5 h-5" />,
    title: "Profit & Loss Statement",
    description: "Latest financial year. Max 5MB (PDF, JPG, PNG).",
    required: true,
  },
  {
    id: "balsh",
    icon: <FileSpreadsheet className="w-5 h-5" />,
    title: "Balance Sheet",
    description: "Latest financial year. Max 5MB (PDF, JPG, PNG).",
    required: true,
  },
  {
    id: "itr",
    icon: <Receipt className="w-5 h-5" />,
    title: "Income Tax Return (ITR)",
    description: "Latest assessment year. Max 5MB (PDF).",
    required: true,
  },
  {
    id: "bankst",
    icon: <Building className="w-5 h-5" />,
    title: "Bank Statement",
    description: "Last 6-12 months. Max 5MB (PDF).",
    required: true,
  },
];

export default function IncomeUpload() {
  const navigate = useNavigate();

  const [incomeDocs, setIncomeDocs] = useState({});
  const [loading, setLoading] = useState(false);

  const handleFileSelect = (docId, fileUrl) => {
    setIncomeDocs((prev) => ({ ...prev, [docId]: fileUrl }));
  };

  const allRequiredUploaded = documents.every(
    (doc) => !doc.required || incomeDocs[doc.id]
  );

  const handleNext = async () => {
    try {
      setLoading(true);

      const userId = localStorage.getItem("userID");

      const response = await axios.post(
        `${SERVER_URL}/incomedocs/${userId}`,
        {
          incomeDocs: incomeDocs, // ⭐ same as KYC format
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log("✔ INCOME DOCS Saved:", response.data);
      navigate("/apply/business");
    } catch (err) {
      console.error("❌ Failed to save income docs:", err);
      alert("Failed to upload income documents.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="p-8 max-w-4xl animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Income Document Upload
        </h1>
        <p className="text-muted-foreground mb-6">
          Please upload the following financial documents to proceed with your
          loan application.
        </p>

        <div className="hdfc-card p-4 mb-8">
          <ProgressBar progress={50} />
        </div>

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

        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate("/apply/kyc")}
            className="hdfc-btn-ghost"
          >
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!allRequiredUploaded || loading}
            className="hdfc-btn-ember disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Uploading..." : "Save & Continue"}
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
