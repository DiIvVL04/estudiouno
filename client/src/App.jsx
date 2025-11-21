import {useState} from "react";

function App() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const endpointMap = {
    add: "suma",
    subtract: "resta",
    multiply: "multiplica",
    divide: "divide",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    const endpoint = endpointMap[operation] || "suma";
    const url = `http://localhost:8081/api/calc/${endpoint}?num1=${encodeURIComponent(
      num1
    )}&num2=${encodeURIComponent(num2)}`;

    try {
      const res = await fetch(url, { method: "GET" });
      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }
      const data = await res.json();
      // Try to handle different possible response shapes
      if (data.result !== undefined) setResult(data.result);
      else setResult(data);
    } catch (err) {
      setError(err.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    

    <>
    {/* ocupo el formulario con estilos de bootstrap */}
    <div className="container mt-5">
      <h1 className="mb-4">Calculadora</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Número 1:</label>
          <input
            type="number"
            className="form-control"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Número 2:</label>
          <input
            type="number"
            className="form-control"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Operación:</label>
          <select
            className="form-select"
            value={operation
}
            onChange={(e) => setOperation(e.target.value)}
          >
            <option value="add">Suma</option>
            <option value="subtract">Resta</option>
            <option value="multiply">Multiplicación</option>
            <option value="divide">División</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Calculando..." : "Calcular"}
        </button>
      </form>
      {error && <div className="alert alert-danger mt-3">Error: {error}</div>}
      {result !== null && !error && (
        <div className="alert alert-success mt-3">Resultado: {result}</div>
      )}
    </div>
    </>
  );
}

export default App;
