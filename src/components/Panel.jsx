import React from 'react';
import useStoredState from '@/lib/useStoredState';
import Icon from '@/components/Icon';

const Panel = ({ title, color, storageKey, badge, children }) => {
  const [open, setOpen] = useStoredState(storageKey, true);

  return (
    <section className={`panel ${open ? '' : 'is-collapsed'}`}>
      <button
        type='button'
        className={`panel-header panel-header--${color}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className='panel-heading'>
          <h2 className='panel-title'>{title}</h2>
          {badge != null && <span className='badge'>{badge}</span>}
        </span>
        <Icon name='chevron-down' className='panel-toggle' />
      </button>
      <div className='panel-collapse' inert={!open}>
        <div className='panel-collapse-inner'>
          <div className='panel-body'>{children}</div>
        </div>
      </div>
    </section>
  );
};

export default Panel;
