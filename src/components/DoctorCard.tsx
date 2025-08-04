type Props = {
  id: string;
  name: string;
  specialization: string;
  image: string;
  available: boolean;
};

const DoctorCard = ({ id, name, specialization, image, available }: Props) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', width: '220px' }}>
      <img src={image} alt={name} width="100%" />
      <h3>{name}</h3>
      <p>{specialization}</p>
      <p style={{ color: available ? 'green' : 'red' }}>
        {available ? 'Available' : 'Unavailable'}
      </p>
      <a href={`/doctor/${id}`}>View Profile</a>
    </div>
  );
};

export default DoctorCard;
