export default function Child({ name }: { name: string }) {
  return (
    <div>
      <h1>name:</h1>
      <span>{name}</span>
    </div>
  );
}
