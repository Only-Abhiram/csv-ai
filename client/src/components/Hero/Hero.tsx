interface HeroProps {
  loading?: boolean;
  onFileSelect?: (file: File) => void;
}
import UploadBox from './UploadBox';
export default function Hero({ loading = false, onFileSelect }: HeroProps) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center px-6">
        <h1 className="text-6xl font-bold tracking-tight">DataQL</h1>
  
        <p className="mt-4 max-w-2xl text-center text-lg text-slate-400">
          Talk to your CSV using AI & SQL.
        </p>
  
        <p className="mt-2 max-w-xl text-center text-slate-500">
          Upload a CSV, ask questions in plain English, and get instant answers
          powered by SQL.
        </p>
  
        <div className="mt-12 w-full max-w-lg">
          <UploadBox loading={loading} onFileSelect={onFileSelect} />

        </div>
      </section>
    );
  }