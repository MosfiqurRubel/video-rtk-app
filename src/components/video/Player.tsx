import type { JSX } from "react";

interface PlayerProps {
  title: string;
  link: string;
}

const Player = ({ title, link }: PlayerProps): JSX.Element => {
  return (
    <div className="w-full aspect-video rounded-lg overflow-hidden">
      <iframe
        width="100%"
        className="aspect-video"
        src={link}
        title={title}
        frameBorder={0}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
};

export default Player;
