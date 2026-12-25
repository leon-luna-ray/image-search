import React from 'react';
import useStoredState from '@/lib/useStoredState';
import Icon from '@/components/Icon';

const Panel = ({ title, color, storageKey, badge, children }) => {
  const [open, setOpen] = useStoredState(storageKey, true);

  return (
    <section className={`panel ${open ? '' : 'is-collapsed'}`}>
      <h2 className='panel-title'>
        <button
          type='button'
          className={`panel-header panel-header--${color}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          <span className='panel-heading'>
            <span>{title}</span>
            {badge != null && <span className='badge'>{badge}</span>}
          </span>
          <Icon name='chevron-down' className='panel-toggle' />
        </button>
      </h2>
      <div className='panel-collapse' inert={!open}>
        <div className='panel-collapse-inner'>
          <div className='panel-body'>{children}</div>
        </div>
      </div>
    </section>
  );
};

export default Panel;
