import { useState } from "react";
import { CheckCircle, XCircle, Calculator, X } from "lucide-react";

const businessTypes = [
  "Sole Proprietorship",
  "Partnership Firm",
  "Private Limited Company",
  "Limited Liability Partnership (LLP)",
  "One Person Company (OPC)",
];

const itrYears = [
  "AY 2024-25",
  "AY 2023-24",
  "AY 2022-23",
  "AY 2021-22",
  "Not Filed",
];

export function EligibilityChecker({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    businessType: "",
    annualTurnover: "",
    monthlyRevenue: "",
    itrFilingYear: "",
  });
  const [result, setResult] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setResult(null);
  };

  const handleEvaluate = () => {
    setIsEvaluating(true);
    
    // Simulate evaluation delay
    setTimeout(() => {
      const turnover = parseFloat(formData.annualTurnover) || 0;
      const revenue = parseFloat(formData.monthlyRevenue) || 0;
      const hasITR = formData.itrFilingYear !== "Not Filed" && formData.itrFilingYear !== "";

      // Eligibility criteria
      const isEligible = 
        turnover >= 10 && // Min 10 Lakhs turnover
        revenue >= 0.5 && // Min 50K monthly revenue
        hasITR && // Must have filed ITR
        formData.businessType !== "";

      setResult(isEligible ? "eligible" : "not-eligible");
      setIsEvaluating(false);
    }, 1500);
  };

  const isFormValid = 
    formData.businessType && 
    formData.annualTurnover && 
    formData.monthlyRevenue && 
    formData.itrFilingYear;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="hdfc-card w-full max-w-lg p-6 animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="icon-wrapper">
              <Calculator className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Check Eligibility</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Business Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Business Type <span className="text-destructive">*</span>
            </label>
            <select
              name="businessType"
              value={formData.businessType}
              onChange={handleChange}
              className="hdfc-input w-full"
            >
              <option value="">Select Business Type</option>
              {businessTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Annual Turnover */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Annual Turnover (in Lakhs) <span className="text-destructive">*</span>
            </label>
            <input
              type="number"
              name="annualTurnover"
              value={formData.annualTurnover}
              onChange={handleChange}
              placeholder="e.g., 50"
              className="hdfc-input w-full"
              min="0"
            />
          </div>

          {/* Monthly Revenue */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Monthly Revenue (in Lakhs) <span className="text-destructive">*</span>
            </label>
            <input
              type="number"
              name="monthlyRevenue"
              value={formData.monthlyRevenue}
              onChange={handleChange}
              placeholder="e.g., 5"
              className="hdfc-input w-full"
              min="0"
            />
          </div>

          {/* ITR Filing Year */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              ITR Filing Year <span className="text-destructive">*</span>
            </label>
            <select
              name="itrFilingYear"
              value={formData.itrFilingYear}
              onChange={handleChange}
              className="hdfc-input w-full"
            >
              <option value="">Select ITR Year</option>
              {itrYears.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Evaluate Button */}
        <button
          onClick={handleEvaluate}
          disabled={!isFormValid || isEvaluating}
          className="hdfc-btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isEvaluating ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Evaluating...
            </span>
          ) : (
            "Evaluate Eligibility"
          )}
        </button>

        {/* Result */}
        {result && (
          <div
            className={`mt-6 p-4 rounded-xl flex items-center gap-3 ${
              result === "eligible"
                ? "bg-success/10 border border-success/20"
                : "bg-destructive/10 border border-destructive/20"
            }`}
          >
            {result === "eligible" ? (
              <>
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
                <div>
                  <p className="font-semibold text-success">Congratulations! You're Eligible</p>
                  <p className="text-sm text-muted-foreground">
                    Based on the information provided, you meet our eligibility criteria for an SME Loan.
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-destructive flex-shrink-0" />
                <div>
                  <p className="font-semibold text-destructive">Not Eligible</p>
                  <p className="text-sm text-muted-foreground">
                    Based on the information provided, you don't meet our current eligibility criteria.
                    Please ensure minimum ₹10L annual turnover, ₹50K monthly revenue, and valid ITR filing.
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
