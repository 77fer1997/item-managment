import '@testing-library/jest-dom';
import 'jest-axe/extend-expect';

// Polyfill for TextEncoder/TextDecoder in test environment
if (typeof globalThis.TextEncoder === 'undefined') {
    // @ts-ignore
    const { TextEncoder, TextDecoder } = require('util');
    // @ts-ignore
    globalThis.TextEncoder = TextEncoder;
    // @ts-ignore
    globalThis.TextDecoder = TextDecoder;
}