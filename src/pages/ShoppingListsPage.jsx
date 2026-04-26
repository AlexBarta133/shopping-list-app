import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShoppingListCard from "../components/ShoppingListCard";
import ShoppingListFormModal from "../components/ShoppingListFormModal";

const currentUserId = "u1";

const initialShoppingLists = [
  {
    id: "1",
    name: "Shopping",
    ownerId: "u1",
    members: ["u1", "u2", "u3"],
    archived: false,
  },
  {
    id: "2",
    name: "Party",
    ownerId: "u2",
    members: ["u1", "u2"],
    archived: false,
  },
  {
    id: "3",
    name: "Weekend shop",
    ownerId: "u1",
    members: ["u1", "u3", "u4", "u5"],
    archived: false,
  },
  {
    id: "4",
    name: "Christmas party",
    ownerId: "u1",
    members: ["u1", "u2", "u3", "u4", "u5"],
    archived: true,
  },
];

export default function ShoppingListsPage() {
  const [shoppingLists, setShoppingLists] = useState(initialShoppingLists);
  const [showArchived, setShowArchived] = useState(false);
  const [modalMode, setModalMode] = useState(null);
  const [selectedList, setSelectedList] = useState(null);

  const navigate = useNavigate();

  const visibleLists = shoppingLists.filter((list) => {
    const userHasAccess =
      list.ownerId === currentUserId || list.members.includes(currentUserId);

    const archiveMatches = showArchived ? list.archived : !list.archived;

    return userHasAccess && archiveMatches;
  });

  function handleCreateList(name) {
    const newList = {
      id: crypto.randomUUID(),
      name,
      ownerId: currentUserId,
      members: [currentUserId],
      archived: false,
    };

    setShoppingLists((currentLists) => [...currentLists, newList]);
    setModalMode(null);
  }

  function handleOpenRenameModal(list) {
    setSelectedList(list);
    setModalMode("rename");
  }

  function handleRenameList(name) {
    setShoppingLists((currentLists) =>
      currentLists.map((list) =>
        list.id === selectedList.id ? { ...list, name } : list
      )
    );

    setSelectedList(null);
    setModalMode(null);
  }

  function handleDeleteList(listId) {
    const confirmed = window.confirm("Do you really want to delete this list?");

    if (!confirmed) return;

    setShoppingLists((currentLists) =>
      currentLists.filter((list) => list.id !== listId)
    );
  }

  function handleArchiveList(listId) {
    setShoppingLists((currentLists) =>
      currentLists.map((list) =>
        list.id === listId ? { ...list, archived: true } : list
      )
    );
  }

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>Shopping Lists</h1>
          <p>Overview of your shopping lists</p>
        </div>

        <div className="page-actions">
          <button onClick={() => setModalMode("create")}>
            + Create new list
          </button>

          <button onClick={() => setShowArchived((value) => !value)}>
            {showArchived ? "Show active lists" : "Show archived lists"}
          </button>
        </div>
      </header>

      <section className="cards-grid">
        {visibleLists.map((list) => {
          const isOwner = list.ownerId === currentUserId;

          return (
            <ShoppingListCard
              key={list.id}
              list={list}
              isOwner={isOwner}
              onOpen={() => navigate(`/lists/${list.id}`)}
              onRename={() => handleOpenRenameModal(list)}
              onDelete={() => handleDeleteList(list.id)}
              onArchive={() => handleArchiveList(list.id)}
            />
          );
        })}
      </section>

      {visibleLists.length === 0 && <p>No shopping lists to display.</p>}

      {modalMode === "create" && (
        <ShoppingListFormModal
          title="Create new shopping list"
          buttonText="Create"
          onSubmit={handleCreateList}
          onClose={() => setModalMode(null)}
        />
      )}

      {modalMode === "rename" && selectedList && (
        <ShoppingListFormModal
          title="Rename shopping list"
          buttonText="Save"
          initialValue={selectedList.name}
          onSubmit={handleRenameList}
          onClose={() => {
            setSelectedList(null);
            setModalMode(null);
          }}
        />
      )}
    </main>
  );
}