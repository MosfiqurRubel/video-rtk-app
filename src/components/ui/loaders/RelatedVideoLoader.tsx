interface RelatedVideoLoaderProps {
  count?: number;
}

const RelatedVideoLoader: React.FC<RelatedVideoLoaderProps> = ({
  count = 5,
}) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex gap-3 animate-pulse">
          <div className="w-24 h-16 bg-gray-300 rounded" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default RelatedVideoLoader;
