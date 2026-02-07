interface DescriptionLoaderProps {
  lines?: number;
}

const DescriptionLoader: React.FC<DescriptionLoaderProps> = ({ lines = 3 }) => {
  return (
    <div className="animate-pulse space-y-3">
      <div className="h-5 bg-gray-300 rounded w-3/4" />

      {Array.from({ length: lines }).map((_, index) => (
        <div key={index} className="h-4 bg-gray-200 rounded w-full" />
      ))}
    </div>
  );
};

export default DescriptionLoader;
