import DatasetCard from "./DatasetCard";
import QueryInput from "./QueryInput";
import QueryList from "./QueryList";
import ResetButton from "./ResetButton";

export default function Workspace() {
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 px-6 py-8">
      <div className="flex justify-end">
        <ResetButton />
      </div>

      <DatasetCard />

      <QueryList />

      <QueryInput />
    </section>
  );
}