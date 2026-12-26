// Turns markers such as [2] into small links to the matching source.
// The space before a marker is dropped so the number hugs its sentence and never wraps on its own.
export const withCitations = (text: string) =>
  text.split(/\s*(\[\d+\])/g).map((part, i) => {
    const m = part.match(/^\[(\d+)\]$/);
    return m ? (
      <a key={i} href={`#source-${m[1]}`} className="cite" data-source={m[1]} aria-label={`Source ${m[1]}`}>
        {m[1]}
      </a>
    ) : (
      part
    );
  });
