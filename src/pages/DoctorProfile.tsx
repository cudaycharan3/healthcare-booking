import { useParams } from 'react-router-dom';
import { doctors } from '../data/doctors';
import AppointmentForm from '../components/AppointmentForm';

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find((d) => d.id === id);

  if (!doctor) return <p>Doctor not found</p>;

  return (
    <div>
      <h2>{doctor.name}</h2>
      <img src={doctor.image} alt={doctor.name} width="300" />
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Bio:</strong> {doctor.bio}</p>

      <AppointmentForm doctorName={doctor.name} />
    </div>
  );
};

export default DoctorProfile;
