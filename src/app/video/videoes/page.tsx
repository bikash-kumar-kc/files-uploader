interface VideoFeedProps {
  videos: IVideoType[];
}

import VideoComponent from "@/src/components/VideoComponent";
import { IVideoType } from "@/src/types/VideoType";
import apiclient from "../../lib/api-clients";

export default async function page() {
  try {
    const videoes = await apiclient.getVideoes();
    return <VideoFeed videos={videoes} />;
  } catch (error) {
    const errormessage =
      error instanceof Error ? error.message : "Failed to fetch videos";
    return <p className="text-red-500">{errormessage}</p>;
  }
}

export function VideoFeed({ videos }: VideoFeedProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {videos.map((video) => (
        <VideoComponent key={video.id?.toString()} video={video} />
      ))}

      {videos.length === 0 && (
        <div className="col-span-full text-center py-12">
          <p className="text-base-content/70">No videos found</p>
        </div>
      )}
    </div>
  );
}
