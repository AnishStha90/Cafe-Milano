import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import { BREW_METHODS, STRENGTHS, TASTES, matchable, recommend } from '../../utils/coffee.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Img from '../ui/Img.jsx';
import PlaceholderBadge from '../ui/PlaceholderBadge.jsx';
import FlavourScales from './FlavourScales.jsx';

const linkButton = 'inline-flex min-h-11 items-center gap-2 text-sm text-cream/75 underline-offset-4 hover:text-cream hover:underline';

/** Joins reasons into "a, b and c". */
const joinReasons = (list) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0]);

/** Three-question quiz that suggests one coffee from the collection. */
export default function CoffeeFinder({ products, content }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0); // one step per question, then the result
  const [answers, setAnswers] = useState({});
  const panelRef = useRef(null);
  const moved = useRef(false);

  // Move focus to the new question or result, so keyboard and screen reader users follow along.
  useEffect(() => {
    if (moved.current) panelRef.current?.querySelector('[data-step-heading]')?.focus({ preventScroll: true });
  }, [step]);

  if (matchable(products).length < 2) return null;

  const questions = [
    { key: 'brew', title: content.brewQuestion, options: BREW_METHODS.filter((b) => products.some((p) => p.brewMethods?.includes(b.value))) },
    { key: 'strength', title: content.strengthQuestion, options: STRENGTHS },
    { key: 'taste', title: content.tasteQuestion, options: TASTES },
  ].filter((q) => q.options.length > 1);

  const go = (next) => {
    moved.current = true;
    setStep(next);
  };
  const answer = (key, value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    go(step + 1);
  };
  const restart = () => {
    setAnswers({});
    go(0);
  };

  const question = questions[step];
  const match = step >= questions.length ? recommend(products, answers) : null;

  return (
    <section id="find-your-coffee" aria-labelledby="finder-title" className="grain relative scroll-mt-20 bg-espresso py-16 text-cream md:py-24">
      <div className="container-editorial relative z-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="finder-title" eyebrow={content.eyebrow} title={content.title} size="display-md" dark />
          <p data-reveal="up" className="body-copy mt-6 max-w-md text-cream/75">{content.description}</p>
        </div>

        <div ref={panelRef} className="min-h-[26rem] lg:col-span-6 lg:col-start-7">
          <motion.div
            key={step}
            initial={reduced || !moved.current ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {question && (
              <>
                <p className="text-sm text-sand">Question {step + 1} of {questions.length}</p>
                <h3 data-step-heading tabIndex={-1} className="display-sm mt-3 text-cream outline-none">{question.title}</h3>
                <ul className="mt-8 border-t border-cream/15">
                  {question.options.map((o) => (
                    <li key={o.value} className="border-b border-cream/15">
                      <button
                        type="button"
                        onClick={() => answer(question.key, o.value)}
                        className="group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-lg hover:text-sand"
                      >
                        <span className="transition-transform duration-300 group-hover:translate-x-3">{o.label}</span>
                        <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-cream/50 group-hover:text-sand" />
                      </button>
                    </li>
                  ))}
                </ul>
                {step > 0 && (
                  <button type="button" onClick={() => go(step - 1)} className={`${linkButton} mt-5`}>
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Previous question
                  </button>
                )}
              </>
            )}

            {match && (
              <div className="grid gap-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center">
                <div className="media-frame aspect-[5/4] sm:aspect-[4/5]">
                  <Img src={match.product.image?.url} alt={match.product.image?.alt || match.product.name} sizes="(min-width: 640px) 20vw, 90vw" className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="text-sm text-sand">{content.resultHeading}</p>
                  <h3 data-step-heading tabIndex={-1} className="display-sm mt-2 text-cream outline-none">{match.product.name}</h3>
                  {match.product.isPlaceholder && <PlaceholderBadge dark className="mt-4" />}
                  <p className="mt-4 text-cream/75">
                    {match.reasons.length ? `It is ${joinReasons(match.reasons)}.` : 'It is the closest match in our collection.'}
                  </p>
                  <FlavourScales product={match.product} dark className="mt-6" />
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Button to={`/our-coffee/${match.product.slug}`}>View this coffee</Button>
                    <button type="button" onClick={restart} className={linkButton}>Start again</button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
