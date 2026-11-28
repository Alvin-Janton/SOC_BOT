// Kept outside the SSR bundle: this module exists only in a completed indexed build.
// Relative resolution inherits the same configured base path as this local script.
import * as pagefind from './pagefind/pagefind.js';
window.socBotPagefind = pagefind;
