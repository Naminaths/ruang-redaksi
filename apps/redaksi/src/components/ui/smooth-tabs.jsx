import {useId, useLayoutEffect, useRef, useState} from 'react';
import {AnimatePresence, LayoutGroup, LazyMotion, useAnimationControls, useIsPresent} from 'motion/react';
import * as m from 'motion/react-m';
import {Button} from './button';
import {usePrefersReducedMotion} from '../../lib/usePrefersReducedMotion';
import './smooth-tabs.css';

const loadFeatures = () => import('./smooth-tab-features').then(module => module.default);
const transition = {duration: 0.18, ease: [0.22, 0.68, 0.25, 1]};
const rest = {x: 0, opacity: 1};
const layers = {
  enter: direction => ({x: direction * 12, opacity: 0.35}),
  visible: rest,
  exit: direction => ({x: -direction * 12, opacity: 0}),
};

export function useSmoothTabs(value, orderedValues) {
  const id = useId();
  const index = orderedValues.indexOf(value);
  const [selection, setSelection] = useState({index, direction: 1});
  let direction = selection.direction;
  if (index !== selection.index) {
    direction = index > selection.index ? 1 : -1;
    setSelection({index, direction});
  }
  const reduceMotion = usePrefersReducedMotion();
  return {id, value, direction, reduceMotion};
}

export function SmoothTabList({tabs, options, onChange, label, className, countClassName, size}) {
  const list = useRef(null);
  function move(event, index) {
    const last = options.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowRight': next = index === last ? 0 : index + 1; break;
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    list.current.children[next].focus();
    onChange(options[next].value);
  }

  return <LazyMotion features={loadFeatures}><LayoutGroup id={tabs.id}>
    <div ref={list} className={className} role="tablist" aria-label={label}>
      {options.map(({value, label: text, count}, index) => {
        const selected = value === tabs.value;
        return <Button key={value} type="button" role="tab" variant="ghost" size={size}
          className="rr-tab" id={tabs.id + '-' + value} aria-controls={tabs.id + '-panel'}
          aria-selected={selected} tabIndex={selected ? 0 : -1}
          onClick={() => onChange(value)} onKeyDown={event => move(event, index)}>
          {selected && (tabs.reduceMotion
            ? <span className="rr-tab-indicator" aria-hidden="true"/>
            : <m.span className="rr-tab-indicator" aria-hidden="true" layoutId="indicator"
                transition={{layout: {type: 'spring', stiffness: 540, damping: 44}, opacity: {duration: 0}}}/>)}
          {text}{count != null && <span className={countClassName}>{count}</span>}
        </Button>;
      })}
    </div>
  </LayoutGroup></LazyMotion>;
}

function ChangingContent({children, direction}) {
  const present = useIsPresent();
  return <m.div className="rr-tab-layer" data-exiting={present ? undefined : ''}
    inert={!present || undefined} aria-hidden={!present || undefined}
    custom={direction} variants={layers} initial="enter" animate="visible" exit="exit" transition={transition}>
    {children}
  </m.div>;
}

function PersistentPanel({tabs, children, panelProps}) {
  const controls = useAnimationControls();
  const previous = useRef(tabs.value);
  useLayoutEffect(() => {
    const changed = previous.current !== tabs.value;
    previous.current = tabs.value;
    if (changed && !tabs.reduceMotion) {
      controls.set({x: tabs.direction * 10, opacity: 0.7});
      controls.start({...rest, transition});
    } else {
      controls.set(rest);
    }
    return () => controls.stop();
  }, [tabs.value, tabs.direction, tabs.reduceMotion, controls]);
  return <m.div {...panelProps} animate={controls}>{children}</m.div>;
}

export function SmoothTabPanel({tabs, persistent = false, className = '', children}) {
  const panelProps = {role: 'tabpanel', id: tabs.id + '-panel', 'aria-labelledby': tabs.id + '-' + tabs.value,
    tabIndex: 0, className: ('rr-tab-panel ' + className).trim()};
  return <LazyMotion features={loadFeatures}>
    {persistent ? <PersistentPanel tabs={tabs} panelProps={panelProps}>{children}</PersistentPanel> :
      <div {...panelProps}>
        <div className="rr-tab-viewport">
          {tabs.reduceMotion ? children : <AnimatePresence initial={false} custom={tabs.direction}>
            <ChangingContent key={tabs.value} direction={tabs.direction}>{children}</ChangingContent>
          </AnimatePresence>}
        </div>
      </div>}
  </LazyMotion>;
}
