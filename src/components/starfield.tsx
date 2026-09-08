export function Starfield() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="starfield-a absolute inset-0" />
      <div className="starfield-b absolute inset-0 opacity-70" />
    </div>
  );
}
