import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ShoppingListCard from "../components/ShoppingListCard";
import ShoppingListFormModal from "../components/ShoppingListFormModal";
import {
  createShoppingList,
  deleteShoppingList,
  getShoppingLists,
  updateShoppingList,
} from "../api/shoppingListsApi";

const currentUserId = "u1";


export default function ShoppingListsPage() {
  const [shoppingLists, setShoppingLists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [modalMode, setModalMode] = useState(null);
  const [selectedList, setSelectedList] = useState(null);

  const navigate = useNavigate();
  useEffect(() => {
  async function loadShoppingLists() {
    try {
      setIsLoading(true);
      setError("");

      const data = await getShoppingLists();
      setShoppingLists(data);
    } catch (error) {
      setError("Failed to load shopping lists.");
    } finally {
      setIsLoading(false);
    }
  }

  loadShoppingLists();
}, []);

  const visibleLists = shoppingLists.filter((list) => {
    const userHasAccess =
      list.ownerId === currentUserId || list.members.includes(currentUserId);

    const archiveMatches = showArchived ? list.archived : !list.archived;

    return userHasAccess && archiveMatches;
  });

  async function handleCreateList(name) {
  try {
    setError("");

    const createdList = await createShoppingList({
      name,
      ownerId: currentUserId,
      members: [currentUserId],
    });

    setShoppingLists((currentLists) => [...currentLists, createdList]);
    setModalMode(null);
  } catch (error) {
    setError("Failed to create shopping list.");
  }
}

  function handleOpenRenameModal(list) {
    setSelectedList(list);
    setModalMode("rename");
  }

  async function handleRenameList(name) {
  try {
    setError("");

    const updatedList = await updateShoppingList(selectedList.id, { name });

    setShoppingLists((currentLists) =>
      currentLists.map((list) =>
        list.id === selectedList.id ? updatedList : list
      )
    );

    setSelectedList(null);
    setModalMode(null);
  } catch (error) {
    setError("Failed to rename shopping list.");
  }
}

  async function handleDeleteList(listId) {
  const confirmed = window.confirm("Do you really want to delete this list?");

  if (!confirmed) return;

  try {
    setError("");

    await deleteShoppingList(listId);

    setShoppingLists((currentLists) =>
      currentLists.filter((list) => list.id !== listId)
    );
  } catch (error) {
    setError("Failed to delete shopping list.");
  }
}

  async function handleArchiveList(listId) {
  try {
    setError("");

    const updatedList = await updateShoppingList(listId, { archived: true });

    setShoppingLists((currentLists) =>
      currentLists.map((list) => (list.id === listId ? updatedList : list))
    );
  } catch (error) {
    setError("Failed to archive shopping list.");
  }
}

  return (
    <main className="page">
    {isLoading && <p>Loading shopping lists...</p>}

    {error && <p className="error-message">{error}</p>}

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

      {!isLoading && (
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
)}

      {!isLoading && visibleLists.length === 0 && <p>No shopping lists to display.</p>}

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