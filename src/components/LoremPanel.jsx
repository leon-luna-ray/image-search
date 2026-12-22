import React, { useState } from 'react';
import { generate } from '../lib/lorem';
import useStoredState from '../lib/useStoredState';

const TYPES = [
  { label: 'Heading', value: 'heading' },
  { label: 'Sentence', value: 'sentence' },
  { label: 'Paragraphs', value: 'paragraphs' },
];

const LoremPanel = () => {
  const [type, setType] = useStoredState('lorem.type', 'paragraphs');
  const [count, setCount] = useStoredState('lorem.count', 3);
  const [text, setText] = useState(() => generate(type, count));
  const [copied, setCopied] = useState(false);

  const regenerate = (nextType = type, nextCount = count) => setText(generate(nextType, nextCount));

  const onTypeChange = (e) => {
    setType(e.target.value);
    regenerate(e.target.value, count);
  };

  const onCountChange = (e) => {
    const value = Math.max(1, Math.min(20, Number(e.target.value) || 1));
    setCount(value);
    regenerate(type, value);
  };

  const onCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
    regenerate();
  };

  return (
    <section className='panel'>
      <header className='panel-header panel-header--pink'>
        <h2 className='panel-title'>Lorem Ipsum</h2>
      </header>
      <div className='panel-body'>
        <div className='controls'>
          <select className='field' value={type} onChange={onTypeChange}>
            {TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
          {type === 'paragraphs' && (
            <input className='field field--number' type='number' min='1' max='20' value={count} onChange={onCountChange} aria-label='Paragraphs' />
          )}
          <button type='button' className={`btn ${copied ? 'btn--green' : 'btn--yellow'}`} onClick={onCopy}>
            <i className={`${copied ? 'check' : 'copy outline'} icon`} />
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button type='button' className='btn' onClick={() => regenerate()}>
            <i className='redo icon' />
            Regenerate
          </button>
        </div>
        <div className='lorem-preview'>{text}</div>
      </div>
    </section>
  );
};

export default LoremPanel;
