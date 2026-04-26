export default function ShoppingListCard({
  list,
  isOwner,
  onOpen,
  onRename,
  onDelete,
  onArchive,
}) {
  return (
    <article className="shopping-list-card">
      <h2>{list.name}</h2>

      <p>Members: {list.members.length}</p>
      <p>Status: {list.archived ? "Archived" : "Open"}</p>

      <div className="card-actions">
        <button onClick={onOpen}>Open</button>

        {isOwner && (
          <>
            <button onClick={onRename}>Rename</button>

            {!list.archived && <button onClick={onArchive}>Archive</button>}

            <button onClick={onDelete}>Delete</button>
          </>
        )}
      </div>
    </article>
  );
}