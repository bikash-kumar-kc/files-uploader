"use client";

import FileUploader from "@/src/components/FileUpload";
import Slider from "@/src/components/Slider";
import {
  ChangeEvent,
  ChangeEventHandler,
  FormEvent,
  SubmitEventHandler,
  useState,
} from "react";
import { toast } from "react-toastify";
import apiclient from "../lib/api-clients";
import { useAuthContext } from "../lib/auth-context/AuthContextProvider";

const UploadFileForm = () => {
  const { user } = useAuthContext();
  const [progressPer, setProgressPer] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fileInfo, setFileInfo] = useState({
    title: "",
    description: "",
    url: "",
    thumbnail: "",
  });
  const [error, setError] = useState({
    title: "",
    description: "",
  });

  const handleFileUploadSuccess = (res: {
    imageUrl: string;
    thumbnail: string;
  }) => {
    console.log("res", res);
    setFileInfo((prevs) => ({
      ...prevs,
      url: res.imageUrl,
      thumbnail: res.thumbnail,
    }));
  };

  const handleUploadVideo = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    console.log(fileInfo);
    if (
      !fileInfo.url ||
      !fileInfo.title ||
      !fileInfo.thumbnail ||
      !fileInfo.description
    ) {
      setError((prevs) => ({
        ...prevs,
        title: fileInfo.title ? prevs.title : "title is required",
        description: fileInfo.description
          ? prevs.description
          : "description is required",
      }));
      setLoading(false);
      return;
    }

    try {
      await apiclient.uploadVideo({ ...fileInfo, userId: user.id });
      setFileInfo({ url: "", description: "", title: "", thumbnail: "" });
      toast.success("File upload successfully");
      setSuccess(true);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleProgressStatus = (progressPer: number) => {
    setProgressPer(progressPer);
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-5xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start gap-6">
        <div>
          <h1 className="text-3xl">Upload your files</h1>
        </div>
        <form
          className="w-full flex gap-4 flex-col"
          onSubmit={handleUploadVideo}
        >
          <div className="w-full space-y-2">
            <label
              htmlFor="title"
              className="block text-sm font-medium text-zinc-300"
            >
              Title
            </label>

            <input
              id="title"
              type="text"
              value={fileInfo.title}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setFileInfo((prevs) => ({ ...prevs, title: e.target.value }))
              }
              placeholder="Enter a title..."
              className="w-full rounded-lg border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-colors duration-200 focus:border-violet-600"
            />
            <p className="text-red-500">{error.title ? error.title : ""}</p>
          </div>

          {/* Description */}
          <div className="space-y-2 w-full">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-zinc-300"
            >
              Description
            </label>

            <textarea
              id="description"
              rows={6}
              value={fileInfo.description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setFileInfo((prevs) => ({
                  ...prevs,
                  description: e.target.value,
                }))
              }
              placeholder="Write a description..."
              className="w-full resize-none rounded-lg border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-colors duration-200 focus:border-violet-600"
            />
            <p className="text-red-500">
              {error.description ? error.description : ""}
            </p>
          </div>
          <FileUploader
            onSuccess={handleFileUploadSuccess}
            onProgress={handleProgressStatus}
            fileType="video"
            success={!!success}
          />
          <Slider value={progressPer} />
          <div>
            <button
              type="submit"
              className="w-full h-12 rounded-md bg-violet-600 text-white font-semibold hover:bg-violet-700 transition"
              disabled={!!loading}
            >
              {loading ? "uploading..." : "Upload file"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default UploadFileForm;
