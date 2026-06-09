export function SpecsGrid() {
  return (
    <section className="py-24 px-8 border-t border-white/10 max-w-7xl mx-auto">
      <h3 className="text-3xl font-orbitron text-pagani-gold mb-12 text-center uppercase tracking-widest">
        Technical Specifications
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-carbon-gray border border-white/5">
          <div className="text-white/60 mb-2 uppercase font-rajdhani">Engine</div>
          <div className="text-2xl font-orbitron">Mercedes-Benz AMG V12</div>
        </div>
        <div className="p-8 bg-carbon-gray border border-white/5">
          <div className="text-white/60 mb-2 uppercase font-rajdhani">Displacement</div>
          <div className="text-2xl font-orbitron">5987 cc</div>
        </div>
        <div className="p-8 bg-carbon-gray border border-white/5">
          <div className="text-white/60 mb-2 uppercase font-rajdhani">Top Speed</div>
          <div className="text-2xl font-orbitron">&gt; 350 km/h</div>
        </div>
      </div>
    </section>
  );
}
