const PropertyCard = () => {
  return (
    <div className="w-full bg-gray-100 rounded-md shadow-sm animate-pulse">
      <div className="h-48 bg-gray-200 rounded-t-md"></div>
      <div className="p-4">
        <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded-md w-1/2 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded-md w-1/4"></div>
      </div>
    </div>
  );
};

export default PropertyCard;