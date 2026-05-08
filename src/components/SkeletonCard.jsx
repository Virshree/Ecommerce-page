function SkeletonCard() {
    return (
      <div className="animate-pulse bg-white rounded-2xl p-4 shadow">
        <div className="h-40 bg-gray-300 rounded"></div>
        <div className="h-4 bg-gray-300 mt-4 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 mt-2 rounded w-1/2"></div>
        <div className="h-6 bg-gray-300 mt-4 rounded w-1/3"></div>
      </div>
    );
  }
  
  export default SkeletonCard;