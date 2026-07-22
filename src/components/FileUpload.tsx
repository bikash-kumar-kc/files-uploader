"use client";

import { useEffect, useState } from "react";
import apiclient from "../app/lib/api-clients";
import {
  ImageKitAbortError,
  ImageKitInvalidRequestError,
  ImageKitServerError,
  ImageKitUploadNetworkError,
  upload,
} from "@imagekit/next";
import { ImagePlus } from "lucide-react";
import Image from "next/image";

interface IFileUploadType {
  onSuccess: (res: any) => void;
  onProgress?: (progress: number) => void;
  fileType?: "image" | "video";
  success: boolean;
}

// UploadExample component demonstrates file uploading using ImageKit's Next.js SDK.
const FileUploader = ({
  onSuccess,
  onProgress,
  fileType,
  success,
}: IFileUploadType) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // validation of file...
  const validateFile = (file: File) => {
    if (fileType === "video") {
      if (!file.type.startsWith("video/")) {
        setError("Please upload a valid video file");
        return false;
      }
      return true;
    }

    if (file.size > 100 * 1024 * 1024) {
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

    const blobUrl = URL.createObjectURL(file);
    setPreview(blobUrl);

    const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;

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
      const requireInfo = {
        thumbnail: res.thumbnailUrl,
        imageUrl: res.url,
      };

      onSuccess(requireInfo);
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

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  useEffect(() => {
    if (success) {
      setPreview(null);
    }
  }, [success]);

  return (
    <>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-zinc-300">
          {fileType === "video" ? "Video" : "Image"}
        </label>

        <label
          htmlFor="file-upload"
          className="group flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-zinc-800  transition-all duration-200 hover:border-violet-600/70 hover:bg-zinc-900 focus-within:border-violet-600"
        >
          {preview ? (
            fileType === "image" ? (
              <Image
                src={preview}
                alt="Preview"
                className="h-full w-full rounded-lg object-cover"
                width={100}
                height={100}
              />
            ) : (
              <video
                src={preview}
                controls
                className="h-full w-full rounded-lg object-cover"
              />
            )
          ) : (
            <>
              <ImagePlus className="mb-3 h-10 w-10 text-zinc-500 transition-colors group-hover:text-violet-500" />

              <p className="text-sm font-medium text-zinc-300">
                Click to upload {fileType}
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                {fileType === "image"
                  ? "PNG, JPG, WEBP, GIF"
                  : "MP4, MOV, AVI, WEBM"}
              </p>
            </>
          )}
        </label>

        <input
          id="file-upload"
          type="file"
          accept={fileType === "video" ? "video/*" : "image/*"}
          onChange={handleFileChange}
          className="hidden"
        />

        {uploading && <p className="text-sm text-zinc-400">Uploading...</p>}

        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    </>
  );
};

export default FileUploader;
