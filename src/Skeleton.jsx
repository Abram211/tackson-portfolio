const Skeleton = ({ width = "w-full", height = "h-full", className = "" }) => {
  return (
    <div
      className={`${width} ${height} bg-gray-300 rounded-lg animate-pulse ${className}`}
    />
  );
};

export default Skeleton;
