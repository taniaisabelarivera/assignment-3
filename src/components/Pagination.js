export default function Pagination({ pageNum, totalPages, onPrev, onNext }) {
  return (
    <footer>
      <nav aria-label="Page nav">
        <ul className="pagination">
          <li>
            <button id="prevButton" onClick={onPrev} disabled={pageNum <= 1}>
              Previous
            </button>
          </li>
          <li>
            <span id="pageNumbers">Page {pageNum} of {totalPages}</span>
          </li>
          <li>
            <button id="nextButton" onClick={onNext} disabled={pageNum >= totalPages}>
              Next
            </button>
          </li>
        </ul>
      </nav>
    </footer>
  );
}