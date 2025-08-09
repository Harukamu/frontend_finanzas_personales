import "../style/SummaryCard.css";

interface SummaryCardProps {
  title: string;
  amount: number;
  type: "income" | "expense" | "saving";
  color: string;
}

const SummaryCard = ({ title, amount, type }: SummaryCardProps) => {
  const getColor = () => {
    switch (type) {
      case "income":
        return "#d1fae5"; // verde suave
      case "expense":
        return "#fee2e2"; // rojo suave
      case "saving":
        return "#e0e7ff"; // azul suave
      default:
        return "#f3f4f6";
    }
  };

  return (
    <div className="summary-card" style={{ backgroundColor: getColor() }}>
      <h3>{title}</h3>
      <p>S/. {amount.toFixed(2)}</p>
    </div>
  );
};

export default SummaryCard;