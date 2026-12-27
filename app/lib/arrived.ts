/**
 * Runs before the first paint. Switching the language is a page load with a view transition,
 * and there the hero should glide across, not open again: this marks such a page for the CSS.
 * It changes <html> before React wakes up, so the layouts suppress the hydration warning.
 */
export const ARRIVED = `addEventListener("pagereveal",e=>{if(e.viewTransition)document.documentElement.dataset.arrived=""})`;
