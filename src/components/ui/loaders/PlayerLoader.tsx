interface PlayerLoaderProps {
  aspect?: "video" | "square";
}

const PlayerLoader: React.FC<PlayerLoaderProps> = ({ aspect = "video" }) => {
  const aspectClass = aspect === "video" ? "aspect-video" : "aspect-square";

  return (
    <div
      className={`w-full ${aspectClass} bg-gray-300 rounded-md animate-pulse`}
    />
  );
};

export default PlayerLoader;
