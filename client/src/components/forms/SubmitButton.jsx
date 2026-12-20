import { LoaderCircle } from 'lucide-react';
import Button from '../ui/Button.jsx';

export default function SubmitButton({ status, children, variant = 'primary', className }) {
  const busy = status === 'submitting';
  return (
    <Button type="submit" variant={variant} icon={!busy} disabled={busy} aria-busy={busy} className={className}>
      {busy ? (
        <span className="inline-flex items-center gap-2">
          <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" /> Sending…
        </span>
      ) : (
        children
      )}
    </Button>
  );
}
