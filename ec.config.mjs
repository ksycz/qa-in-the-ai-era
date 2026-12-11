import { defineEcConfig } from 'astro-expressive-code';
import { focusablePre } from './ec-focusable-pre.mjs';

export default defineEcConfig({ plugins: [focusablePre()] });
