import { useState } from 'react';
import Hero from '../components/Hero/Hero.tsx';
import Workspace from '../components/Workspace/Workspace.tsx';
import { uploadCsv } from '../api/upload.api.ts';
type AppStatus = "EMPTY" | "PROCESSING" | "READY";
export default function Home() {
    const [status, setStatus] = useState<AppStatus>("EMPTY");
    const handleUpload = async (file: File) => {
        try {
          setStatus("PROCESSING");
    
          const response = await uploadCsv(file);
    
          console.log(response);
          console.log("Hey gotcha response");
    
          // later
          // save dataset
          // localStorage
          // set cookie already handled by backend
    
          setStatus("READY");
        } catch (err) {
          console.error(err);
    
          setStatus("EMPTY");
        }
      };
    return (
        <main className="min-h-screen bg-slate-950 text-white">
            {status === "EMPTY" && (
                <Hero onFileSelect={handleUpload} />
            )}

            {status === "PROCESSING" && (
                <Hero loading />
            )}

            {status === "READY" && (
                <Workspace />
            )}
        </main>
    );
}