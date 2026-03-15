function DoctorCard({ doctor }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
      }}
    >
      <h3>{doctor.full_name}</h3>
      <p>{doctor.specialization}</p>
      {doctor.bio && (
        <p>
          <em>{doctor.bio}</em>
        </p>
      )}
    </div>
  );
}

export default DoctorCard;
