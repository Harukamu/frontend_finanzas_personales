import { useNavigate } from "react-router-dom";
import "./SummaryActions.css"; // Opcional si quieres estilizar aparte

const SummaryActions = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
      <button onClick={() => navigate("/add-income")} className="btn-income">+ Ingreso</button>
      <button onClick={() => navigate("/add-expense")} className="btn-expense">+ Gasto</button>
    </div>
  );
};

export default SummaryActions;
