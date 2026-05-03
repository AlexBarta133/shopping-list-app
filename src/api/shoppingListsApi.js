let shoppingLists = [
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

function wait(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getShoppingLists() {
  await wait();

  return [...shoppingLists];
}

export async function createShoppingList(newList) {
  await wait();

  const createdList = {
    id: crypto.randomUUID(),
    archived: false,
    ...newList,
  };

  shoppingLists = [...shoppingLists, createdList];

  return createdList;
}

export async function updateShoppingList(listId, changes) {
  await wait();

  shoppingLists = shoppingLists.map((list) =>
    list.id === listId ? { ...list, ...changes } : list
  );

  return shoppingLists.find((list) => list.id === listId);
}

export async function deleteShoppingList(listId) {
  await wait();

  shoppingLists = shoppingLists.filter((list) => list.id !== listId);

  return { success: true };
}