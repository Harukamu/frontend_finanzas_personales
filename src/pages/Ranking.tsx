import CategoryRankingChart from "../components/charts/CategoryRankingChart";
import HighestRecordChart from "../components/charts/HighestRecordChart";

const Ranking = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Ranking de Categorías</h2>
      <CategoryRankingChart />
      <h2 className="text-2xl font-bold mt-10 mb-4">Top Ingreso, Gasto y Ahorro</h2>
      <HighestRecordChart />
    </div>
  );
};

export default Ranking;