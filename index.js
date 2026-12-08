const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let doctors = [
  { id: 1, name: 'Dr. Alisher Karimov', specialization: 'Kardiolog', room: '101' },
  { id: 2, name: 'Dr. Gulchehra Aliyeva', specialization: 'Terapevt', room: '102' },
  { id: 3, name: 'Dr. Jasur Baxtiyorov', specialization: 'Neuropatolog', room: '103' },
  { id: 4, name: "Dr. Xolbo'tayeva Sevinch", specialization: 'Terapevt', room: '104' }
];

let appointments = [
  { id: 1, patientName: 'Malika Karimova', doctorId: 1, date: '2026-06-15', time: '10:00' }
];

app.get('/api/doctors', (req, res) => {
  res.json(doctors);
});

app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

app.post('/api/appointments', (req, res) => {
  const { patientName, doctorId, date, time } = req.body;

  if (!patientName || !doctorId || !date || !time) {
    return res.status(400).json({ message: "Barcha maydonlarni to'ldiring!" });
  }

  const exists = appointments.some(
    (a) => String(a.doctorId) === String(doctorId) && a.date === date && a.time === time
  );

  if (exists) {
    return res.status(400).json({ message: 'Bu vaqt allaqachon band qilingan!' });
  }

  const newAppointment = {
    id: appointments.length + 1,
    patientName: String(patientName).trim(),
    doctorId: Number(doctorId),
    date,
    time
  };

  appointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});