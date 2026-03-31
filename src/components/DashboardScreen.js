import { useEffect, useState } from "react";

const Dashboard = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // جلب التقييمات
    fetch("http://127.0.0.1:8000/api/evaluations")
      .then(res => res.json())
      .then(data => {
        setEvaluations(data.data.data);
      });

    // جلب الإحصائيات
    fetch("http://127.0.0.1:8000/api/evaluations/stats")
      .then(res => res.json())
      .then(data => {
        setStats(data.data);
      });
  }, []);

  return (
    <div>
      {/* Statistiques */}
      {stats && (
        <div>
          <h2>Statistiques</h2>
          <p>⭐ Travail: {stats.averages.travail}</p>
          <p>⭐ Service: {stats.averages.service}</p>
          <p>📊 Total: {stats.total}</p>
        </div>
      )}

      {/* Liste */}
      <h2>Liste des évaluations</h2>

      <ul>
        {evaluations.map((item) => (
          <li key={item.id}>
            Travail: {item.travail} |
            Service: {item.service} |
            Temps: {item.temps}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;