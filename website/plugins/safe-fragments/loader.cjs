/** Patch only anchor decoding in the bundle; never modify installed dependency files. */
module.exports = function safeFragmentLoader(source) {
  const original = 'const id = decodeURIComponent(hash.substring(1));';
  if (source.split(original).length !== 2) {
    throw new Error('Review the safe-fragments workaround: Docusaurus anchor decoding has changed.');
  }
  return source.replace(original, `let id;
        try {
            id = decodeURIComponent(hash.substring(1));
        } catch (error) {
            if (!(error instanceof URIError)) throw error;
            return; // Malformed fragment: skip anchor scrolling, but continue route lifecycles.
        }`);
};
