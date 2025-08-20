const Paginations = ({ totalpages, currentpage, handlePageChange }) => {
  return (
    <div className="flex items-center justify-center gap-2 my-8">
      {Array.from({ length: totalpages }, (_, i) => (
        <button
          key={i}
          onClick={() => handlePageChange(i + 1)}
          className={`w-10 h-10 rounded-full transition-all duration-300 ${
            i + 1 === currentpage
              ? "bg-primary text-white font-bold"
              : "bg-gray-200 hover:bg-gray-300 text-gray-600"
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export default Paginations;
