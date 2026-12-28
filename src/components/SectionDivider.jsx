/**
 * Restrained visual transition divider connecting major portfolio sections.
 */
const SectionDivider = () => (
  <div aria-hidden="true" className="relative h-14 overflow-hidden sm:h-20">
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-[min(640px,82%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b6ff5c]/[0.045] blur-3xl" />
    <div className="section-divider-line absolute inset-x-0 top-1/2 mx-auto h-px w-[min(1120px,86%)] -translate-y-1/2" />
    <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b6ff5c]/55 shadow-[0_0_14px_rgba(182,255,92,0.6)]" />
  </div>
)

export default SectionDivider
