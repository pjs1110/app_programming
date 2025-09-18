export default function History({ records }) {
  if (!records.length) return <p style={{ opacity: 0.7 }}>기록 없음</p>;
  return (
    <ul>
      {records.map((r, idx) => (
        <li key={idx}>{r}</li>
      ))}
    </ul>
  );
}
