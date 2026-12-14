// A small message that pops up in the bottom-right corner.
// The CartProvider decides when to show it and what it says.
export default function Toast({ message }) {
  if (!message) return null; // nothing to show

  return (
    // role="status" makes screen readers read the message out loud
    <div
      role="status"
      className="fixed bottom-6 right-6 z-50 rounded-lg bg-green-600 px-5 py-3 font-semibold text-white shadow-lg"
    >
      {message}
    </div>
  );
}
