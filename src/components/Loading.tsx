import "../style/Loading.css";

const Loading = () => {
  return (
    <div className="spinner-overlay">
      <div className="spinner" />
      <p>Cargando...</p>
    </div>
  );
};

export default Loading;
