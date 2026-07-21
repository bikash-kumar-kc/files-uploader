"use client";

import FileUploader from "@/src/components/FileUpload";
import Slider from "@/src/components/Slider";
import { useState } from "react";

const UploadFileForm = () => {
  const [progressPer, setProgressPer] = useState<number>(0);

  const handleFileUploadSuccess = () => {};

  const handleProgressStatus = (progressPer: number) => {
    setProgressPer(progressPer);
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start gap-2">
        <FileUploader
          onSuccess={handleFileUploadSuccess}
          onProgress={handleProgressStatus}
        />
        <Slider value={progressPer} />
      </main>
    </div>
  );
};

export default UploadFileForm;
