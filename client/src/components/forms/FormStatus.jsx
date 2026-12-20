import { AnimatePresence, motion } from 'motion/react';
import { CircleCheck, CircleAlert } from 'lucide-react';
import cn from '../../utils/cn.js';

export default function FormStatus({ status, message, dark = false, className }) {
  const show = (status === 'success' || status === 'error') && message;
  return (
    <div aria-live="polite" className={className}>
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            key={status + message}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            role={status === 'error' ? 'alert' : 'status'}
            className={cn(
              'flex items-start gap-3 border-l-2 px-4 py-3 text-sm',
              status === 'success'
                ? cn('border-coffee-green', dark ? 'bg-coffee-green/10 text-cream' : 'bg-coffee-green/8 text-espresso')
                : cn('border-milano-red', dark ? 'bg-milano-red/10 text-cream' : 'bg-milano-red/8 text-espresso')
            )}
          >
            {status === 'success' ? (
              <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-coffee-green" />
            ) : (
              <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-milano-red" />
            )}
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
