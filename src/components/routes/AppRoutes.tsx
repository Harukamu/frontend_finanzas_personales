import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
import Dashboard from "../../pages/Dashboard";
import Incomes from "../../pages/Incomes";
import Expenses from "../../pages/Expenses";
import AddIncome from "../forms/AddIncome";
import AddExpense from "../forms/AddExpense";
import Ranking from "../../pages/Ranking";
import Layout from "../Layaout";
import ProtectedRoute from "../ProtectedRoute";
import Home from "../../pages/Home";

const AppRoutes = () => {

  return (
    <Routes>
      <Route path="/" element={ <Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Rutas protegidas con layout */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/incomes" element={<Incomes />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/add-income" element={<AddIncome />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/Ranking" element={<Ranking />} />
      </Route>

      {/* Ruta comodín */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
