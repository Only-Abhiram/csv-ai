export default function QueryList() {
    return (
        <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6">
      {/* <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-900 p-6"> */}
        <div className="flex h-full items-center justify-center text-center">
          <div>
            <h3 className="text-lg font-medium">
              No queries yet
            </h3>
  
            <p className="mt-2 text-sm text-slate-400">
              Ask your first question about the uploaded CSV.
            </p>
          </div>
        </div>
      </div>
    );
  }