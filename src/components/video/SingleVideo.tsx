import { useParams } from "react-router-dom";
import { useGetSingleVideoQuery } from "@/features/video/videoApi";
// import Player from "@/components/video/Player";
import Description from "@/components/video/Description";
import RelatedVideos from "@/components/video/RelatedVideos";
import Player from "@/components/video/Player";
import PlayerLoader from "@/components/ui/loaders/PlayerLoader";
import DescriptionLoader from "@/components/ui/loaders/DescriptionLoader";
import RelatedVideoLoader from "@/components/ui/loaders/RelatedVideoLoader";
import Error from "@/components/ui/Error";
import type { Video as VideoType } from "@/types";
import type { JSX } from "react";

type RouteParams = {
  videoId: string;
};

const SingleVideo = (): JSX.Element => {
  const { videoId } = useParams<RouteParams>();

  const {
    data: video,
    isLoading,
    isError,
  } = useGetSingleVideoQuery(videoId as string, {
    skip: !videoId,
  });

  let content: JSX.Element | null = null;

  // loading state
  if (isLoading) {
    content = (
      <>
        <PlayerLoader />
        <DescriptionLoader />
      </>
    );
  }

  // error state
  else if (isError) {
    content = <Error message="There was an error!" />;
  }

  // success state
  else if (video?.id) {
    content = (
      <>
        <Player link={video.link} title={video.title} />
        <Description video={video as VideoType} />
      </>
    );
  }

  return (
    <section className="grid grid-cols-3 gap-2 lg:gap-8">
      <div className="col-span-full w-full space-y-8 lg:col-span-2">
        {content}
      </div>

      {isLoading ? (
        <>
          <RelatedVideoLoader />
          <RelatedVideoLoader />
          <RelatedVideoLoader />
        </>
      ) : video?.id ? (
        <RelatedVideos id={video.id} title={video.title} />
      ) : (
        <Error message="There was an error!" />
      )}
    </section>
  );
};

export default SingleVideo;
