const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let doctors = [
  { id: 1, name: 'Dr. Alisher Karimov', specialization: 'Kardiolog', room: '101' },
  { id: 2, name: 'Dr. Gulchehra Aliyeva', specialization: 'Terapevt', room: '102' },
  { id: 3, name: 'Dr. Jasur Baxtiyorov', specialization: 'Neuropatolog', room: '103' },
  { id: 4, name: 'Dr. Xolbotayeva Sevinch', specialization: 'Terapevt', room: '104' }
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
  const newAppointment = {
    id: appointments.length + 1,
    ...req.body
  };
  appointments.push(newAppointment);
  res.json(newAppointment);
});

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <title>Tibbiy Klinika Qabul Tizimi</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f4f6f9; margin: 0; padding: 20px; color: #333; }
        .container { max-width: 900px; margin: auto; background: #fff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
        h1 { text-align: center; color: #0056b3; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; }
        .card { background: #fdfdfd; border: 1px solid #e1e4e8; border-radius: 6px; padding: 15px; margin-bottom: 12px; }
        form { display: flex; flex-direction: column; gap: 12px; background: #f8f9fa; padding: 20px; border-radius: 8px; border: 1px solid #e1e4e8; }
        input, select, button { padding: 12px; font-size: 15px; border: 1px solid #ccc; border-radius: 4px; }
        button { background: #0056b3; color: white; border: none; cursor: pointer; font-weight: bold; }
        button:hover { background: #004085; }
        ul { list-style: none; padding: 0; }
        li { background: #fff; border: 1px solid #e1e4e8; padding: 12px; margin-bottom: 10px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🏥 Tibbiy Klinika Qabul Tizimi</h1>
        <div class="grid">
            <div>
                <h2>👨‍⚕️ Mavjud Shifokorlar</h2>
                <div id="doctors-list">Yuklanmoqda...</div>
                <h2>📅 Qabulga Yozilish</h2>
                <form id="appointment-form">
                    <input type="text" id="patientName" placeholder="Bemor F.I.Sh." required>
                    <select id="doctorId" required>
                        <option value="">Shifokorni tanlang</option>
                    </select>
                    <input type="date" id="date" required>
                    <input type="time" id="time" required>
                    <button type="submit">Qabulni Band Qilish</button>
                </form>
            </div>
            <div>
                <h2>📋 Faol Qabullar Ro'yxati</h2>
                <div id="appointments-list">Yuklanmoqda...</div>
            </div>
        </div>
    </div>
    <script>
        async function loadData() {
            try {
                const docRes = await fetch('/api/doctors');
                const doctors = await docRes.json();
                const docList = document.getElementById('doctors-list');
                const doctorSelect = document.getElementById('doctorId');
                
                docList.innerHTML = '';
                doctorSelect.innerHTML = '<option value="">Shifokorni tanlang</option>';
                
                doctors.forEach(doc => {
                    docList.innerHTML += \`<div class="card"><strong>\${doc.name}</strong> - \${doc.specialization} (Xona: \${doc.room})</div>\`;
                    doctorSelect.innerHTML += \`<option value="\${doc.id}">\${doc.name} (\${doc.specialization})</option>\`;
                });

                const appRes = await fetch('/api/appointments');
                const appointments = await appRes.json();
                const appList = document.getElementById('appointments-list');
                
                appList.innerHTML = '';
                appointments.forEach(app => {
                    const doc = doctors.find(d => d.id == app.doctorId);
                    const docName = doc ? doc.name : 'Noma\\'lum';
                    appList.innerHTML += \`<li><span><strong>\${app.patientName}</strong> -> \${docName}<br><small>\${app.date} \${app.time}</small></span></li>\`;
                });
            } catch (err) {
                console.error(err);
            }
        }

        document.getElementById('appointment-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const newApp = {
                patientName: document.getElementById('patientName').value,
                doctorId: document.getElementById('doctorId').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value
            };
            await fetch('/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newApp)
            });
            document.getElementById('appointment-form').reset();
            loadData();
        });

        loadData();
    </script>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});