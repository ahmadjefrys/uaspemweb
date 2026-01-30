const express = require('express'); // 1. Panggil library-nya
const cors = require('cors');       // 2. Panggil izin aksesnya
const app = express();              // 3. NAH, INI YANG TADI HILANG (Bikin variabel app)

app.use(cors()); // Gunakan izin akses

// Data dummy (Poin b UAS)
const dummyTransactions = [
  { id: 1, from: "0x123...", amount: "0.5 ETH", timestamp: "2026-01-30" },
  { id: 2, from: "0x456...", amount: "1.2 ETH", timestamp: "2026-01-31" }
];

app.get('/api/transactions', (req, res) => {
  res.json({ success: true, data: dummyTransactions });
});

// Baris yang bikin error tadi karena 'app' belum dibuat di atas
const PORT = 5000;
app.listen(PORT, () => {
  console.log("=======================================");
  console.log(`SERVER NYALA BOS!`);
  console.log(`Cek di: http://localhost:${PORT}/api/transactions`);
  console.log("=======================================");
});