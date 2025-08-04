import { doctors } from '../data/doctors';
import DoctorCard from '../components/DoctorCard';

const Home = () => {
  return (
    <div>
      <h2>Available Doctors</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {doctors.map((doc) => (
          <DoctorCard key={doc.id} {...doc} />
        ))}
      </div>
    </div>
  );
};

export default Home;
