import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ShoppingListsPage from "./pages/ShoppingListsPage";
import ShoppingListDetailPage from "./pages/ShoppingListDetailPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/lists" />} />
        <Route path="/lists" element={<ShoppingListsPage />} />
        <Route path="/lists/:id" element={<ShoppingListDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}