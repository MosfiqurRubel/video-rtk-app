interface VideoLoaderProps {
  className?: string;
}

const VideoLoader: React.FC<VideoLoaderProps> = ({ className = "" }) => {
  return (
    <div className={`animate-pulse space-y-2 ${className}`}>
      <div className="w-full h-40 bg-gray-300 rounded-md" />
      <div className="h-4 bg-gray-300 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-1/2" />
    </div>
  );
};

export default VideoLoader;
