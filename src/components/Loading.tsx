export const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-3 bg-white/10 rounded-full animate-pulse"></div>
      </div>
      <p className="text-white text-lg">正在获取天气数据...</p>
    </div>
  );
};
