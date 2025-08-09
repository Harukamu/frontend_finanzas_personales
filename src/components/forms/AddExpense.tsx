import { useEffect, useState } from "react";
import { deleteExpense, getExpenses, postExpense, updateExpense } from "../../services/financeService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import type { Expense } from "../../services/financeService";
import { GiExpense } from "react-icons/gi";

const AddExpense = () => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  
  const fetchExpenses = async()=>{
      try {
        const response = await getExpenses()
        setExpenses(response.data)
      } catch (error) {
        console.error("Error al cargar ingresos:", error)
      }
    }
  
    useEffect(()=>{
      fetchExpenses()
    },[])

    const startEditing = (expense: Expense) => {
      setAmount(expense.amount.toString());
      setCategory(expense.category);
      setDescription(expense.description);
      setDate(expense.date);
      setEditId(expense.id);
      setIsEditing(true);
    };

    const resetForm = () => {
      setAmount("");
      setCategory("");
      setDescription("");
      setDate("");
    };

    const handleDelete = async (id: number) => {
      try {
        await deleteExpense(id);
        toast.success("Gasto eliminado");
        fetchExpenses(); // Recarga la lista actualizada
      } catch (err: any) {
        console.error("Error al eliminar gasto:", err.response?.data || err.message);
        toast.error("Error al eliminar gasto");
      }
    };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const payload = {
    amount: parseFloat(amount),
    category,
    description,
    date,
  };

  try {
    if (isEditing && editId !== null) {
      // Modo edición
      await updateExpense(editId, payload);
      toast.success("Gasto actualizado");
    } else {
      // Modo agregar
      await postExpense(payload);
      toast.success("Gasto registrado");
    }

    resetForm();
    fetchExpenses();
    setIsEditing(false);
    setEditId(null);
  } catch (err: any) {
    console.error("Error al guardar gasto:", err.response?.data || err.message);
    toast.error("Error al guardar gasto");
  }
};

  return (
    <div>
      <form className="form-card" onSubmit={handleSubmit}>
        <select value={category} onChange={(e) => setCategory(e.target.value)} required>
          <option value="">Selecciona una categoría</option>
          <option value="Alimentos">Alimentación</option>
          <option value="Transporte">Transporte</option>
          <option value="Vivienda">Vivienda</option>
          <option value="Salud">Salud</option>
          <option value="Educación">Educación</option>
          <option value="Entretenimiento">Entretenimiento</option>
          <option value="Otros">Otros</option>
        </select>
        <input type="text" placeholder="Descripción" value={description} onChange={(e) => setDescription(e.target.value)} required/>
        <input type="number" placeholder="Monto" value={amount} onChange={(e) => setAmount(e.target.value)} required
        />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required
        />
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button type="submit">Guardar</button>
          <button type="button" onClick={() => navigate("/dashboard")}>Cancelar</button>
        </div>
      </form>

      <div style={{ marginTop: "1rem" }}>
        <h3>
          <GiExpense style={{ marginRight: "6px", verticalAlign: "middle" }} />
          Gastos registrados
          </h3>
          <ul>
            {expenses.map((expense) => (
              <li key={expense.id} style={{ marginBottom: "0.5rem" }}>
                <strong>{expense.category}</strong> - {expense.description} - ${expense.amount} - {expense.date}
                <button
                  onClick={() => handleDelete(expense.id)}
                  style={{ marginLeft: "1rem", color: "white", backgroundColor: "red", border: "none", padding: "4px 8px", cursor: "pointer" }}
                >
                  Eliminar
                </button>
                <button
                  onClick={() => startEditing(expense)}
                  style={{ marginLeft: "0.5rem", backgroundColor: "orange", color: "white", border: "none", padding: "4px 8px", cursor: "pointer" }}
                >
                  Editar
                </button>
              </li>
            ))}
          </ul>
      </div>
    </div>
  );
};

export default AddExpense;