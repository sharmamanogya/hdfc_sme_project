import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { EligibilityChecker } from "@/components/EligibilityChecker";
import {
  Rocket,
  Percent,
  Calendar,
  FileCheck,
  Building2,
  Landmark,
  CheckCircle,
  Send,
} from "lucide-react";

const features = [
  {
    icon: <Rocket className="w-5 h-5" />,
    title: "Quick Disbursal",
    description: "Fast and hassle-free loan processing to meet your urgent business needs.",
  },
  {
    icon: <Percent className="w-5 h-5" />,
    title: "Competitive Rates",
    description: "Benefit from some of the best interest rates in the market.",
  },
  {
    icon: <Calendar className="w-5 h-5" />,
    title: "Flexible Tenure",
    description: "Choose a repayment schedule that aligns with your business's cash flow.",
  },
];

const kycDocuments = [
  "PAN Card",
  "Aadhaar Card",
  "Address Proof (Utility Bill, Passport)",
];

const incomeDocuments = [
  "Last 2 years ITR",
  "Bank Statements (Last 6 months)",
  "Audited Financial Statements",
];

const businessDocuments = [
  "Business Registration Certificate",
  "GST Registration Certificate",
  "Trade License",
];

export default function SMELoan() {
  const navigate = useNavigate();
  const [showEligibility, setShowEligibility] = useState(false);


//handle ApplyNow for Application
const handleApplyNow = () => {
  // enable "My Applications"
  localStorage.setItem("applicationStarted", "true");

  // initial loan progress (optional)
  localStorage.setItem("loanProgress", "25");

  // navigate to first application step
  navigate("/apply/personal");
};


  return (
    <MainLayout>
      <div className="p-8 animate-fade-in">
        {/* Hero Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-foreground mb-3">
            Unlock Your Business Potential with HDFC SME Loans
          </h1>
          <p className="text-muted-foreground mb-6 max-w-2xl">
            Get the financial support you need to grow your business with our flexible and
            competitive SME loan options.
          </p>
          <div className="flex gap-4">
            <button className="hdfc-btn-outline">View Interest Rates</button>
            <button 
              onClick={() => setShowEligibility(true)}
              className="hdfc-btn-primary flex items-center gap-2"
            >
              <Rocket className="w-4 h-4" />
              Check Eligibility
            </button>
          </div>
        </div>

        {/* Key Features */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        {/* Required Documents */}
        <section className="mb-20">
          <h2 className="text-xl font-semibold text-foreground mb-6">Required Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* KYC Documents */}
            <div className="hdfc-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="icon-wrapper">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground">KYC Documents</h3>
              </div>
              <ul className="space-y-3">
                {kycDocuments.map((doc) => (
                  <li key={doc} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Income Documents */}
            <div className="hdfc-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="icon-wrapper">
                  <Landmark className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground">Income Documents</h3>
              </div>
              <ul className="space-y-3">
                {incomeDocuments.map((doc) => (
                  <li key={doc} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Proof */}
            <div className="hdfc-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="icon-wrapper">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground">Business Proof</h3>
              </div>
              <ul className="space-y-3">
                {businessDocuments.map((doc) => (
                  <li key={doc} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

         {/* Floating Apply Button  */}
        <button
          onClick={() => navigate("/apply/personal")}
          className="floating-btn"
        >
          <Send className="w-5 h-5" />
          Apply Now
        </button>

        {/* <button onClick={handleApplyNow} className="floating-btn">
  <Send className="w-5 h-5" />
  Apply Now
</button> */}

      </div>

      {/* Eligibility Checker Modal */}
      <EligibilityChecker 
        isOpen={showEligibility} 
        onClose={() => setShowEligibility(false)} 
      />
    </MainLayout>
  );
}
