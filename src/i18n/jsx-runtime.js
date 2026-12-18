import { jsx as _jsx, jsxs as _jsxs, Fragment } from 'react/jsx-runtime';
import { fixProps } from './fix';

export { Fragment };
export const jsx = (type, props, key) => _jsx(type, fixProps(props), key);
export const jsxs = (type, props, key) => _jsxs(type, fixProps(props), key);
