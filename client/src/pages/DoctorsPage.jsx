import { useState, useEffect } from "react";
import axios from "axios";
import DoctorCard from "../components/DoctorCard";

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Завантаження...</p>;

  if (doctors.length === 0) return <p>Лікарів не знайдено</p>;

  return (
    <div>
      <h2>Список лікарів</h2>
      {doctors.map((d) => (
        <DoctorCard key={d.id} doctor={d} />
      ))}
    </div>
  );
}

export default DoctorsPage;
