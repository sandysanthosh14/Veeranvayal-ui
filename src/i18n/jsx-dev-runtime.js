import { jsxDEV as _jsxDEV, Fragment } from 'react/jsx-dev-runtime';
import { fixProps } from './fix';

export { Fragment };
export const jsxDEV = (type, props, key, isStatic, source, self) =>
  _jsxDEV(type, fixProps(props), key, isStatic, source, self);
