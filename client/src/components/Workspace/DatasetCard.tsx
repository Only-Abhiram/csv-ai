export default function DatasetCard() {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-lg font-semibold">employees.csv</h2>
  
        <div className="mt-4 flex gap-8 text-sm text-slate-400">
          <span>Rows: 2,518</span>
  
          <span>Columns: 8</span>
        </div>
  
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            "id",
            "name",
            "salary",
            "department",
            "email",
            "city",
          ].map((column) => (
            <span
              key={column}
              className="rounded-full bg-slate-800 px-3 py-1 text-xs"
            >
              {column}
            </span>
          ))}
        </div>
      </div>
    );
  }