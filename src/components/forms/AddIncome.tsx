import { useEffect, useState } from "react";
import { getIncomes, postIncome, deleteIncome, updateIncome } from "../../services/financeService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import type { Income } from "../../services/financeService";
import { TbCashRegister } from "react-icons/tb";

const AddIncome = ( ) => {
  const [amount, setAmount] = useState("");
  const [source, setSource] = useState("");
  const [date, setDate] = useState("");
  const [incomes, setIncomes] = useState<Income[]>([])
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const navigate = useNavigate()

  const fetchIncomes = async()=>{
    try {
      const response = await getIncomes()
      setIncomes(response.data)
    } catch (error) {
      console.error("Error al cargar ingresos:", error)
    }
  }

  useEffect(()=>{
    fetchIncomes()
  },[])

  const resetForm = () => {
    setAmount("");
    setSource("");
    setDate("");
    setIsEditing(false);
    setEditId(null);
  }

  const startEditing = (income: Income) => {
    setAmount(income.amount.toString());
    setSource(income.source);
    setDate(income.date);
    setEditId(income.id);
    setIsEditing(true);
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteIncome(id);
      toast.success("Ingreso eliminado");
      fetchIncomes();
    } catch (error: any) {
      console.error("Error al eliminar ingreso:", error.response?.data || error.message);
      toast.error("Error al eliminar ingreso");
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { amount: parseFloat(amount), source, date }

    try {
      if (isEditing && editId !== null) {
        await updateIncome(editId, payload);
        toast.success("Ingreso actualizado");
      } else {
        await postIncome(payload);
        toast.success("Ingreso registrado exitosamente");
      }
      resetForm();
      fetchIncomes();
    } catch (error: any) {
      console.error("Error al registrar ingreso:", error.response?.data || error.message);
      toast.error("Error al registrar ingreso");
    }
  };

  return (
    <div>
      <form className="form-card" onSubmit={handleSubmit}>
        <input  type="number" placeholder="Monto" value={amount} onChange={(e) => setAmount(e.target.value)} required/>
        <input type="text" placeholder="Fuente (ej. Sueldo)" value={source} onChange={(e) => setSource(e.target.value)}required/>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <div className="form-buttons">
          <button type="submit">Guardar</button>
          <button type="button" onClick={()=>navigate("/dashboard")}>Cancelar</button>
        </div>
      </form>
      <div style={{ marginTop: "1rem" }}>
        <h3> 
          <TbCashRegister style={{ marginRight: "8px", verticalAlign: "middle" }} />
          Ingresos registrados
        </h3>
        <ul>
          {incomes.map((income: any) => (
            <li key={income.id}>
              {income.source} — S/ {income.amount} — {new Date(income.date).toLocaleDateString()}
               <button
                  onClick={() => handleDelete(income.id)}
                  style={{ marginLeft: "1rem", color: "white", backgroundColor: "red", border: "none", padding: "4px 8px", cursor: "pointer" }}
                >
                  Eliminar
                </button>
                <button
                  onClick={() => startEditing(income)}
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

export default AddIncome;
