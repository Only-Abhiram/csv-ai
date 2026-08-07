import { Upload, LoaderCircle } from "lucide-react";

interface UploadBoxProps {
  loading?: boolean;
  onFileSelect?: (file: File) => void;
}

export default function UploadBox({
  loading = false,
  onFileSelect,
}: UploadBoxProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    onFileSelect?.(file);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-lg">
      <label
        className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-slate-700 p-10 transition
        ${
          loading
            ? "cursor-not-allowed opacity-70"
            : "hover:border-blue-500 hover:bg-slate-800"
        }`}
      >
        {loading ? (
          <>
            <LoaderCircle className="h-10 w-10 animate-spin text-blue-500" />

            <div className="text-center">
              <p className="font-medium">Processing your CSV...</p>

              <p className="mt-1 text-sm text-slate-400">
                Parsing, creating database & extracting schema
              </p>
            </div>
          </>
        ) : (
          <>
            <Upload className="h-10 w-10 text-blue-500" />

            <div className="text-center">
              <p className="font-medium">Upload your CSV</p>

              <p className="mt-1 text-sm text-slate-400">
                Click to browse or drag & drop
              </p>
            </div>
          </>
        )}

        <input
          type="file"
          accept=".csv"
          hidden
          disabled={loading}
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
}