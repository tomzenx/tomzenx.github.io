// SHELL — owned by home-intro after dispatch

/**
 * Homepage intro (DD § 3.7). First viewport and LCP, so never revealed.
 * Copy is exact (brief). The sr-only comma makes screen readers pause.
 */
export function Intro() {
  return (
    <section className="bg-quiet-canvas px-quiet-gutter pt-quiet-page-top pb-quiet-section text-center">
      <div className="mx-auto max-w-quiet-content">
        <h1 className="text-quiet-ink">
          <span className="block text-quiet-body-lg font-semibold">Tommy Truong</span>
          <span className="sr-only">, </span>
          <span className="mt-3 block text-quiet-display">Product Designer.</span>
        </h1>
        <p className="mt-4 text-quiet-lede text-quiet-ink-secondary">Currently at Cisco Systems.</p>
      </div>
    </section>
  );
}
