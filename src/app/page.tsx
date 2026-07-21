import Image from "next/image";
import FileUploader from "../components/FileUpload";

export default function Home() {
  const [progressPer, setProgressPer] = useState<number>(0);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <FileUploader />
      </main>
    </div>
  );
}
