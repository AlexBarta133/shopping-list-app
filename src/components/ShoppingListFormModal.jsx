import { useState } from "react";

export default function ShoppingListFormModal({
  title,
  buttonText,
  initialValue = "",
  onSubmit,
  onClose,
}) {
  const [name, setName] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    onSubmit(trimmedName);
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{title}</h2>

        <form onSubmit={handleSubmit}>
          <label>
            List name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoFocus
            />
          </label>

          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit">{buttonText}</button>
          </div>
        </form>
      </div>
    </div>
  );
}