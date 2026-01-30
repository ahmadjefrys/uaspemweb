import WalletConnect from './component/WalletConnect';
import TransactionList from './component/TransactionList';

function App() {
  return (
    <div style={{ 
      backgroundColor: '#121212', 
      minHeight: '100vh', 
      color: '#ffffff', 
      fontFamily: 'Inter, sans-serif',
      padding: '40px 20px' 
    }}>
      <header style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-1px' }}>
          DASBOR <span style={{ color: '#f6851b' }}>WEB3</span> 
        </h1>
        <p style={{ opacity: 0.7 }}>Project ahmad jefry -Informatics C</p>
      </header>

      <main style={{ maxWidth: '600px', margin: '0 auto' }}>
        <WalletConnect />
        <div style={{ margin: '40px 0', borderBottom: '1px solid #333' }}></div>
        <TransactionList />
      </main>
    </div>
  );
}

export default App;