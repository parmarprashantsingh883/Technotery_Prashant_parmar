function ConfirmModal({ show, onClose, onConfirm }) {
  if (!show) return null;

  return (
    <div className="modal-backdrop-custom">
      <div className="modal-box">
        <h5>Confirm Delete</h5>
        <p>Are you sure?</p>

        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>

          <button className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
