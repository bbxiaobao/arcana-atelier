// Renders lightweight inline *emphasis* markers as real italic <em> elements
// instead of showing raw markdown asterisks in UI copy.
export function RichText({ text }) {
  if (!text) return null;
  const parts = String(text).split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}
