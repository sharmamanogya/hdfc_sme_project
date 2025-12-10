export function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="icon-wrapper mb-4">{icon}</div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
