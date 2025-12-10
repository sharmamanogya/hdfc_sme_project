import { useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";

export default function Home() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-8 animate-fade-in">
        <div className="text-center max-w-xl">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Welcome to HDFC SME
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Your partner in business growth. Let's get started.
          </p>
          <button
            onClick={() => navigate("/sme-loan")}
            className="hdfc-btn-primary text-lg py-3 w-[95%] max-w-[320px]"
          >
            SME Loan
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
