export function Input({ type, name, id }) {
  return (
    <input
      type={type}
      name={name}
      id={id}
      className="border border-gray-400 p-4 rounded-lg"
    />
  );
}
