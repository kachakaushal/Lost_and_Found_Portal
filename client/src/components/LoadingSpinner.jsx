const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        <div className={`${sizes[size]} rounded-full border-4 border-primary-100 border-t-primary-400 animate-spin`} />
        <div className={`absolute inset-0 ${sizes[size]} rounded-full border-4 border-transparent border-b-coral-400 animate-spin`} style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
      </div>
      {text && <p className="mt-4 text-gray-500 text-sm animate-pulse">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;