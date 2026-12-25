import React from 'react';
import useTheme from '@/lib/useTheme';
import Icon from '@/components/Icon';
import ImagePanel from '@/components/ImagePanel';
import LoremPanel from '@/components/LoremPanel';
import '@/components/App.css';

const App = () => {
  const { theme, isManual, toggle, resetToSystem } = useTheme();

  return (
    <div className='app'>
      <header className='app-header'>
        <h1 className='app-title'>
          <span className='app-title-mark'>Place</span>holdr
        </h1>
        <span className='app-tag'>dummy data, done fast</span>
        <div className='controls app-theme'>
          {isManual && (
            <button type='button' className='btn btn--icon' onClick={resetToSystem} title='Use system theme' aria-label='Use system theme'>
              <Icon name='desktop' />
            </button>
          )}
          <button type='button' className='btn btn--icon btn--lilac' onClick={toggle} title='Toggle dark mode' aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
        </div>
      </header>
      <main className='app-stack'>
        <LoremPanel />
        <ImagePanel />
      </main>
      <footer className='app-footer'>
        © {new Date().getFullYear()}{' '}
        <a href='https://www.rayluna.dev' target='_blank' rel='noreferrer'>
          rayluna.dev<span className='sr-only'> (opens in new tab)</span>
        </a>
      </footer>
    </div>
  );
};

export default App;
