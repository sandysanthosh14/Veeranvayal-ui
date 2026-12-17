// Shows "தமிழ் / English" on two lines: Tamil first, English smaller below.
export default function Bi({ text, size = '0.65em', className = '' }) {
  if (!text) return null;
  const i = text.indexOf(' / ');
  if (i < 0) return <>{text}</>;
  return (
    <span className={`block ${className}`}>
      <span className="block">{text.slice(0, i)}</span>
      <span className="block font-sans font-semibold opacity-75 leading-snug" style={{ fontSize: size }}>
        {text.slice(i + 3)}
      </span>
    </span>
  );
}
