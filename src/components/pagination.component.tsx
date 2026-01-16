import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  className?: string;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}: PaginationProps) => {
  return (
    <div className={`flex items-center justify-center gap-2 mt-4 ${className}`}>
      <button
        className="p-3 border border-gray-200 rounded-full"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <FiArrowLeft className={`${currentPage === 1 && "text-gray-400"}`} />
      </button>

      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;
        return (
          <button
            key={page}
            className={`border px-4 py-2 rounded-full border-gray-200 ${
              currentPage === page && "bg-[#212121] text-white"
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        );
      })}

      <button
        className="p-3 border border-y border-r border-gray-200 rounded-full"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <FiArrowRight
          className={`${currentPage === totalPages && "text-gray-400"}`}
        />
      </button>
    </div>
  );
};

export default Pagination;
