const SectionLoader = () => {
  return (
    <div
      className="flex min-h-[240px] items-center justify-center text-slate-gray dark:text-slate-white transition-colors duration-500"
      role="status"
      aria-live="polite"
    >
      <span className="font-mono text-sm animate-pulse">Loading...</span>
    </div>
  );
};

export default SectionLoader;
