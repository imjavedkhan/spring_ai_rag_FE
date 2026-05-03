export function Button({ children, ...props }) {
  return (
    <button
      className="border border-blue-600 bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-50 transition"
      {...props}
    >
      {children}
    </button>
  );
}
