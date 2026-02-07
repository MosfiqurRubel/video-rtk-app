import { useGetRelatedVideosQuery } from "@/features/api/apiSlice";
import RelatedVideo from "./RelatedVideo";
import RelatedVideoLoader from "@/components/ui/loaders/RelatedVideoLoader";
import Error from "@/components/ui/Error";
import type { Video } from "@/types";
import type { JSX } from "react";

interface RelatedVideosProps {
  id: string;
  title: string;
}

const RelatedVideos = ({ id, title }: RelatedVideosProps): JSX.Element => {
  const {
    data: relatedVideos,
    isLoading,
    isError,
  } = useGetRelatedVideosQuery({ id, title });

  let content: JSX.Element | JSX.Element[] | null = null;

  if (isLoading) {
    content = (
      <>
        <RelatedVideoLoader />
        <RelatedVideoLoader />
        <RelatedVideoLoader />
      </>
    );
  } else if (isError) {
    content = <Error />;
  } else if (relatedVideos?.length === 0) {
    content = <Error message="No related videos found!" />;
  } else if (relatedVideos && relatedVideos.length > 0) {
    content = relatedVideos.map((video: Video) => (
      <RelatedVideo key={video.id} video={video} />
    ));
  }

  return (
    <div className="col-span-full lg:col-auto max-h-570  overflow-y-auto">
      {content}
    </div>
  );
};

export default RelatedVideos;
