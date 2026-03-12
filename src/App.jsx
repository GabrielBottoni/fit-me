import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NovoTreino from "./pages/NovoTreino";
import DetalhesTreino from "./pages/DetalhesTreino";
import Graficos from "./pages/Graficos";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/treino/novo"
          element={
            <ProtectedRoute>
              <NovoTreino />
            </ProtectedRoute>
          }
        />
        <Route
          path="/treino/:id"
          element={
            <ProtectedRoute>
              <DetalhesTreino />
            </ProtectedRoute>
          }
        />
        <Route
          path="/graficos"
          element={
            <ProtectedRoute>
              <Graficos />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
