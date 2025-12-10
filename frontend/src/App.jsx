import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SMELoan from "./pages/SMELoan";
import PersonalData from "./pages/PersonalData";
import KYCUpload from "./pages/KYCUpload";
import IncomeUpload from "./pages/IncomeUpload";
import BusinessInfo from "./pages/BusinessInfo";
import Feedback from "./pages/Feedback";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sme-loan" element={<SMELoan />} />
          <Route path="/apply/personal" element={<PersonalData />} />
          <Route path="/apply/kyc" element={<KYCUpload />} />
          <Route path="/apply/income" element={<IncomeUpload />} />
          <Route path="/apply/business" element={<BusinessInfo />} />
          <Route path="/apply/feedback" element={<Feedback />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
