'use client';

import { useRef, useState } from 'react';

const TABS = [
  {
    id: 'tab-1',
    panelId: 'panel-1',
    label: 'Overview',
    content:
      'Siphon pulls scattered notes into one place. Each project keeps its sources, drafts and decisions together.'
  },
  {
    id: 'tab-2',
    panelId: 'panel-2',
    label: 'Usage',
    content:
      'Use the panel for one job at a time. Keep tab labels to one or two words and never hide the only route to a task.'
  },
  {
    id: 'tab-3',
    panelId: 'panel-3',
    label: 'Accessibility',
    content: (
      <>
        The tablist uses <code>aria-selected</code> and arrow-key navigation. The active tab is soft charcoal on off-white in light theme and soft off-white on charcoal in dark theme.
      </>
    )
  }
];

export function TabsDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLButtonElement>) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = TABS.length - 1;

    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="sp-tabs ds-tabs-demo">
      <div className="sp-tablist" role="tablist" aria-label="Example tabs">
        {TABS.map((tab, i) => {
          const active = i === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              className="sp-tab"
              role="tab"
              id={tab.id}
              aria-controls={tab.panelId}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              type="button"
              onClick={() => setActiveIndex(i)}
              onKeyDown={(e) => handleKeyDown(i, e)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {TABS.map((tab, i) => (
        <div
          key={tab.panelId}
          className="sp-tabpanel"
          role="tabpanel"
          id={tab.panelId}
          aria-labelledby={tab.id}
          tabIndex={0}
          hidden={i !== activeIndex}
        >
          <p>{tab.content}</p>
        </div>
      ))}
    </div>
  );
}

export function DialogDemo() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [projectName, setProjectName] = useState('Untitled project');

  return (
    <>
      <div className="ds-row">
        <button
          className="sp-btn sp-btn--secondary"
          type="button"
          onClick={() => dialogRef.current?.showModal()}
        >
          Open dialog
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="sp-dialog"
        id="demo-dialog"
        aria-labelledby="demo-dialog-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className="sp-dialog__header">
          <h2 className="sp-dialog__title" id="demo-dialog-title">
            Rename project
          </h2>
          <button
            className="sp-btn sp-btn--ghost sp-btn--sm sp-btn--icon"
            type="button"
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="sp-dialog__body ds-dialog-form">
          <p>Names can be changed at any time. Your share links stay the same.</p>
          <div className="sp-field">
            <label className="sp-field__label" htmlFor="dialog-name">
              Project name
            </label>
            <input
              className="sp-input"
              id="dialog-name"
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>
        </div>
        <div className="sp-dialog__footer">
          <button className="sp-btn sp-btn--ghost" type="button" onClick={() => dialogRef.current?.close()}>
            Cancel
          </button>
          <button className="sp-btn sp-btn--primary" type="button" onClick={() => dialogRef.current?.close()}>
            Save name
          </button>
        </div>
      </dialog>
    </>
  );
}
