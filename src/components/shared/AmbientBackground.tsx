export default function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-grid-wrap">
        <div className="ambient-grid" />
      </div>
      <div className="ambient-orb ambient-orb-blue" />
      <div className="ambient-orb ambient-orb-orange" />
      <div className="ambient-orb ambient-orb-violet" />
      <div className="ambient-grain" />
    </div>
  );
}