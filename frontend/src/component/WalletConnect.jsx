import { useState } from 'react';
import { ethers } from 'ethers';

// alamat abi
const CONTRACT_ADDRESS = "0xd9145CCE52D386f254917e481eB44e9943F39138"; 
const ABI = [
  "function totalDonations() view returns (uint256)",
  "function donate() public payable"
];

function WalletConnect() {
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState('');
  const [totalDonation, setTotalDonation] = useState('0');



  const [errorMessage, setErrorMessage] = useState('');

  const konekin = async () => {
    try {
      if (window.ethereum) {
        // 1. Minta izin akses MetaMask
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send("eth_requestAccounts", []);
        
        // 2. Ambil Saldo Wallet User
        const balanceWei = await provider.getBalance(accounts[0]);
        setAddress(accounts[0]);
        setBalance(ethers.formatEther(balanceWei));

        // 3. Baca Data dari Smart Contract (Poin C)
        const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
        const total = await contract.totalDonations(); 
        setTotalDonation(ethers.formatEther(total));
      } else {
        alert("Waduh, MetaMask-nya belum ada di browser!");
      }
    } catch (err) {
  console.error("Gagal Koneksi:", err);
  // Ganti alert jadi state
  setErrorMessage("Waduh, koneksi gagal. Cek MetaMask kamu!"); 
}
  };
  {errorMessage && (
  <p style={{ color: '#ff4d4d', fontSize: '12px', marginTop: '10px' }}>
    {errorMessage}
  </p>
)}

  return (
    <div style={{ 
      background: 'linear-gradient(145deg, #1e1e1e, #252525)', 
      padding: '30px', 
      borderRadius: '20px', 
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      textAlign: 'center',
      border: '1px solid #333'
    }}>
      <h3 style={{ color: '#aaa', fontSize: '12px', marginBottom: '20px', letterSpacing: '2px' }}>WEB3 INTERFACE</h3>
      
      <button onClick={konekin} style={{
        backgroundColor: address ? '#2ecc71' : '#f6851b',
        color: 'white',
        border: 'none',
        padding: '12px 24px',
        borderRadius: '12px',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: address ? '0 0 15px rgba(46, 204, 113, 0.3)' : '0 0 15px rgba(246, 133, 27, 0.3)'
      }}>
        {address ? "✓ DOMPET TERHUBUNG" : "KONEK METAMASK"}
      </button>

      {address && (
        <div style={{ marginTop: '25px', color: '#fff' }}>
          <div style={{ backgroundColor: '#121212', padding: '12px', borderRadius: '10px', marginBottom: '15px', border: '1px solid #333' }}>
            <span style={{ color: '#666', fontSize: '10px', display: 'block' }}>WALLET ADDRESS</span>
            <code style={{ color: '#f6851b', fontSize: '12px' }}>{address}</code>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
            <div>
              <span style={{ color: '#666', fontSize: '10px', display: 'block' }}>YOUR BALANCE</span>
              <strong style={{ fontSize: '1.1rem' }}>{parseFloat(balance).toFixed(4)} ETH</strong>
            </div>
            <div style={{ height: '30px', borderLeft: '1px solid #333' }}></div>
            <div>
              <span style={{ color: '#666', fontSize: '10px', display: 'block' }}>TOTAL DONATION</span>
              <strong style={{ fontSize: '1.1rem', color: '#2ecc71' }}>{totalDonation} ETH</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WalletConnect;