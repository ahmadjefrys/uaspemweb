import { useState, useEffect } from 'react';

function TransactionList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Menarik data dari Backend port 5000 (Poin B)
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(hasil => {
        if (hasil.success) {
          setData(hasil.data);
        }
      })
      .catch(err => console.error("Waduh Mas Jef, Server Backendnya belum jalan!"));
  }, []);

  return (
    <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h3 style={{ color: '#333' }}>Riwayat Transaksi (Data Backend)</h3>
      <div style={{ display: 'grid', gap: '10px' }}>
        {data.length > 0 ? data.map(tx => (
          <div key={tx.id} style={{ border: '1px solid #eee', padding: '10px', borderRadius: '5px', textAlign: 'left' }}>
            <p style={{ margin: 0, fontSize: '14px' }}><strong>Jumlah:</strong> {tx.amount}</p>
            <p style={{ margin: 0, fontSize: '12px', color: '#666' }}><strong>Dari:</strong> {tx.from}</p>
            <p style={{ margin: 0, fontSize: '11px', color: '#999' }}><strong>Tanggal:</strong> {tx.timestamp}</p>
          </div>
        )) : <p>Lagi nunggu data dari backend nih...</p>}
      </div>
    </div>
  );
}

export default TransactionList;