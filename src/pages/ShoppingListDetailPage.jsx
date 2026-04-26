import { Link, useParams } from "react-router-dom";

export default function ShoppingListDetailPage() {
  const { id } = useParams();

  return (
    <main className="page">
      <Link to="/lists">← Back to lists</Link>

      <h1>Shopping List Detail</h1>

      <p>Detail of shopping list with ID: {id}</p>
    </main>
  );
}