import { SendHorizontal } from "lucide-react";

export default function QueryInput() {
  return (
    <form className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <input
        type="text"
        placeholder="Ask anything about your CSV..."
        className="flex-1 bg-transparent outline-none placeholder:text-slate-500"
      />

      <button
        type="submit"
        className="rounded-lg bg-blue-600 p-3 transition hover:bg-blue-500"
      >
        <SendHorizontal size={18} />
      </button>
    </form>
  );
}