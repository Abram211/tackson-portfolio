const Skeleton = ({ width = "w-full", height = "h-full", className = "" }) => {
  return (
    <div
      className={`${width} ${height} bg-[var(--theme-border)] rounded-lg animate-pulse ${className}`}
    />
  );
};

export default Skeleton;
