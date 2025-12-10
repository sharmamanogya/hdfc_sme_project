export function StepIndicator({ currentStep, totalSteps, label }) {
  return (
    <div className="mb-6">
      <p className="text-sm text-muted-foreground mb-2">
        Step {currentStep} of {totalSteps}: {label}
      </p>
      <div className="flex gap-1">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <div
            key={index}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              index < currentStep ? "bg-primary" : "bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
