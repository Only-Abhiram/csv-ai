import { useState } from 'react';
import Hero from '../components/Hero/Hero.tsx';
import Workspace from '../components/Workspace/Workspace.tsx';
type AppStatus = "EMPTY" | "PROCESSING" | "READY";
export default function Home() {
    const [status, setStatus] = useState<AppStatus>("READY");

    return (
        <main className="min-h-screen bg-slate-950 text-white">
            {status === "EMPTY" && (
                <Hero />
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