import { useGetVideosQuery } from "@/features/video/videoApi";
import Video from "@/components/video/Video";
import VideoLoader from "@/components/ui/loaders/VideoLoader";
import Error from "@/components/ui/Error";
import type { Video as VideoType } from "@/types";

const Videos = () => {
  const { data: videos, isLoading, isError } = useGetVideosQuery();

  // decide what to render
  let content = null;

  if (isLoading) {
    content = <VideoLoader />;
  }
  if (!isLoading && isError) {
    content = <Error message="Failed to load video" />;
  }
  if (!isLoading && !isError && videos?.length === 0) {
    content = <Error message="No videos found!" />;
  }
  if (!isLoading && !isError && videos?.length > 0) {
    content = videos.map((video: VideoType) => (
      <Video key={video.id} video={video} />
    ));
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
      {content}
    </div>
  );

  //   col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3
};

export default Videos;
