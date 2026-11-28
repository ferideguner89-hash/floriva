export default function DashCard({ text, data, comp }) {
  return (
    <dl className="admin-metric mb-0">
      <dt><span aria-hidden="true">{comp}</span>{text}</dt>
      <dd>{data}</dd>
    </dl>
  );
}
