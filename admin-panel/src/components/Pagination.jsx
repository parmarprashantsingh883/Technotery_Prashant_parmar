function Pagination({ page, setPage, total }) {
  const pages = Math.ceil(total / 10);

  return (
    <div className="d-flex gap-2 mt-3">
      <button
        className="btn btn-sm btn-secondary"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span>Page {page} / {pages}</span>

      <button
        className="btn btn-sm btn-secondary"
        disabled={page === pages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
