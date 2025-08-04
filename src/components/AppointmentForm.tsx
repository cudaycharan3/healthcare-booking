import { useState } from 'react';

interface Props {
  doctorName: string;
}

const AppointmentForm = ({ doctorName }: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [datetime, setDatetime] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return <p>Appointment booked with {doctorName}!</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Book Appointment with {doctorName}</h3>
      <input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Your Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input type="datetime-local" value={datetime} onChange={e => setDatetime(e.target.value)} required />
      <button type="submit">Confirm Booking</button>
    </form>
  );
};

export default AppointmentForm;
