"use client";

import { useState } from "react";
import apiclient from "../app/lib/api-clients";
import {
  ImageKitAbortError,
  ImageKitInvalidRequestError,
  ImageKitServerError,
  ImageKitUploadNetworkError,
  upload,
} from "@imagekit/next";

interface IFileUploadType {
  onSuccess: (res: any) => void;
  onProgress?: (progress: number) => void;
  fileType?: "image" | "video";
}

// UploadExample component demonstrates file uploading using ImageKit's Next.js SDK.
const FileUploader = ({ onSuccess, onProgress, fileType }: IFileUploadType) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // validation of file...
  const validateFile = (file: File) => {
    if (fileType === "video") {
      if (!file.type.startsWith("video/")) {
        setError("Please upload a valid video file");
      }
      return false;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 mb");
      return false;
    }
    return true;
  };

  // handle file change...
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploading(true);
    const file = e.target.files?.[0];

    if (!file || !validateFile(file)) return;

    const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

    try {
      if (!publicKey) {
        setError("Failed to get the public key !");
        return;
      }

      const authRes = await apiclient.generateAuthParams();
      const res = await upload({
        file,
        fileName: file.name,
        publicKey: publicKey,
        signature: authRes.signature,
        expire: Number(authRes.expire),
        token: authRes.token,
        onProgress: (event) => {
          if (event.lengthComputable && onProgress) {
            const percent = (event.loaded / event.total) * 100;
            onProgress(Math.round(percent));
          }
        },
      });

      onSuccess(res);
    } catch (error) {
      if (error instanceof ImageKitAbortError) {
        console.error("Upload aborted:", error.reason);
        setError("Upload abort");
      } else if (error instanceof ImageKitInvalidRequestError) {
        console.error("Invalid request:", error.message);
        setError(error.message);
      } else if (error instanceof ImageKitUploadNetworkError) {
        console.error("Network error:", error.message);
        setError(error.message);
      } else if (error instanceof ImageKitServerError) {
        console.error("Server error:", error.message);
        setError(error.message);
      } else {
        console.error("Upload error:", error);
        setError("Upload Error");
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <input
        type="file"
        accept={fileType === "video" ? "video/*" : "image/*"}
        onChange={handleFileChange}
        className="border"
      />

      {uploading && <span>loading...</span>}
      {error && <span className=" text-red-500 w-full">{error}</span>}
    </>
  );
};

export default FileUploader;
