import React from 'react';

const make = (tag: keyof JSX.IntrinsicElements) => {
  return ({ children, ...props }: any) => {
    // strip animation-specific props so they don't appear on DOM
    const { initial, animate, exit, transition, whileHover, whileTap, variants, ...rest } = props || {};
    return React.createElement(tag, rest, children);
  };
};

export const motion = new Proxy(
  {
    div: make('div'),
    h1: make('h1'),
    h2: make('h2'),
    h3: make('h3'),
    p: make('p'),
    span: make('span'),
    img: make('img'),
    section: make('section'),
    button: make('button'),
    iframe: make('iframe'),
    ul: make('ul'),
    li: make('li'),
    header: make('header'),
    footer: make('footer'),
  },
  {
    get(target, prop: string) {
      if (prop in target) return (target as any)[prop];
      return make(prop as any);
    },
  }
);

export const useInView = (_ref: any, _opts?: any) => true;
export const AnimatePresence = ({ children }: any) => <>{children}</>;
export default motion;
