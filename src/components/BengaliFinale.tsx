import { Fragment, useEffect, useState } from 'react';

interface BengaliFinaleProps {
  active: boolean;
}

const PART_1 = 'তুমি আমার কল্পনার থেকেও অনেক বেশি সুন্দর.!!!';
const PART_2 = 'তুমি কিন্তু';
const PART_3_WORDS = ['আমার', 'হলে', 'মন্দ', 'হত', 'না…!!'];

type FinaleStep = 'idle' | 'part1' | 'part2' | 'part3';

export function BengaliFinale({ active }: BengaliFinaleProps) {
  const [step, setStep] = useState<FinaleStep>('idle');

  useEffect(() => {
    if (!active) {
      setStep('idle');
      return;
    }

    // Brief breath after dissolve settles -> Part 1
    const t1 = window.setTimeout(() => setStep('part1'), 80);
    // Hold Part 1 ~2.5s -> Part 2
    const t2 = window.setTimeout(() => setStep('part2'), 2580);
    // Hold Part 2 ~1.3s -> Part 3
    const t3 = window.setTimeout(() => setStep('part3'), 3880);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [active]);

  if (!active) return null;

  const showPart1 = step === 'part1' || step === 'part2' || step === 'part3';
  const softenPart1 = step === 'part2' || step === 'part3';
  const showPart2 = step === 'part2' || step === 'part3';
  const softenPart2 = step === 'part3';
  const showPart3 = step === 'part3';

  return (
    <section
      className="finale-screen"
      aria-live="polite"
      aria-label="Message"
    >
      <div className="finale-inner">
        <p
          className={[
            'finale-part',
            'finale-part--one',
            showPart1 ? 'is-visible' : '',
            softenPart1 ? 'is-softened' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {PART_1}
        </p>

        <p
          className={[
            'finale-part',
            'finale-part--two',
            showPart2 ? 'is-visible' : '',
            softenPart2 ? 'is-softened' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {PART_2}
        </p>

        <p
          className={[
            'finale-part',
            'finale-part--three',
            showPart3 ? 'is-visible' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {PART_3_WORDS.map((word, index) => (
            <Fragment key={index}>
              <span
                className="finale-word"
                style={{ transitionDelay: showPart3 ? `${index * 95}ms` : '0ms' }}
              >
                {word}
              </span>
              {index < PART_3_WORDS.length - 1 ? ' ' : ''}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
