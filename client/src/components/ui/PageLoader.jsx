export default function PageLoader({ dark = false }) {
  return (
    <div className={`grid min-h-[70vh] place-items-center ${dark ? 'bg-espresso' : 'bg-cream'}`} role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="relative block h-px w-24 overflow-hidden bg-espresso/10">
          <span className="absolute inset-y-0 left-0 w-1/3 animate-[loader_1.2s_ease-in-out_infinite] bg-milano-red" />
        </span>
        <span className="sr-only">Loading</span>
      </div>
      <style>{'@keyframes loader{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}'}</style>
    </div>
  );
}
