export default function StoreProgress({ steps, active }: { steps: string[]; active: number }) {
  return (
    <div className="store-progress" aria-label={`Step ${active} of ${steps.length}`}>
      {steps.map((step, index) => {
        const number = index + 1;
        return <div className={`progress-step ${number < active ? "done" : ""} ${number === active ? "active" : ""}`} key={step}>
          <span>{number < active ? "✓" : number}</span><small>{step}</small>
        </div>;
      })}
    </div>
  );
}
