import React, { useState } from 'react';
import { generate } from '@/lib/lorem';
import useStoredState from '@/lib/useStoredState';
import Icon from '@/components/Icon';
import Panel from '@/components/Panel';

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
    <Panel title='Lorem Ipsum' color='pink' storageKey='lorem.open'>
      <div className='controls'>
        <select className='field' value={type} onChange={onTypeChange} aria-label='Text type'>
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
        {type === 'paragraphs' && (
          <input className='field field--number' type='number' min='1' max='20' value={count} onChange={onCountChange} aria-label='Number of paragraphs' />
        )}
        <button type='button' className={`btn ${copied ? 'btn--green' : 'btn--yellow'}`} onClick={onCopy}>
          <Icon name={copied ? 'check' : 'copy'} />
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button type='button' className='btn' onClick={() => regenerate()} title='Regenerate'>
          <Icon name='redo' />
          <span className='btn-label'>Regenerate</span>
        </button>
      </div>
      <span className='sr-only' role='status'>{copied ? 'Copied to clipboard' : ''}</span>
      <div className='lorem-preview' role='region' aria-label='Generated text' tabIndex={0}>
        <span key={text} className='lorem-text' lang='la'>{text}</span>
      </div>
    </Panel>
  );
};

export default LoremPanel;
