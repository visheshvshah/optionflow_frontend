import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory, deleteAnalysis } from '../api/client';

const History = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getHistory();
      setHistory(response.data);
    } catch (err) {
      setError('ERR: UNABLE_TO_LOAD_HISTORY');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteAnalysis(id);
      setHistory((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError('ERR: UNABLE_TO_DELETE_RECORD');
    }
  };

  return (
    <main style={{ paddingTop: 80, paddingBottom: 60 }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <button
            className="button outline"
            style={{ color: '#f0a500', borderColor: '#f0a500', fontFamily: 'monospace', height: 34, padding: '0 12px', fontSize: '0.8rem', background: 'transparent' }}
            onClick={() => navigate('/dashboard')}
          >
            [ ← BACK_TO_ANALYSIS ]
          </button>
          <h1 className="section-title" style={{ margin: 0 }}>&gt; SYS.ANALYSIS_HISTORY <span className="cursor-blink"></span></h1>
        </div>
        
        {loading ? (
          <div className="card panel-accent" style={{ padding: 28, borderTopColor: 'var(--cyan)' }}>
            <p style={{ color: 'var(--cyan)', margin: 0 }}>FETCHING_RECORDS...</p>
          </div>
        ) : error ? (
          <div className="card panel-accent" style={{ padding: 28, borderTopColor: 'var(--red)' }}>
            <p style={{ color: 'var(--red)', margin: 0 }}>[!] {error}</p>
          </div>
        ) : history.length === 0 ? (
          <div className="card panel-accent" style={{ padding: 28, borderTopColor: 'var(--muted)' }}>
            <p style={{ color: 'var(--muted)', margin: 0 }}>NO_ANALYSES_FOUND — Run an analysis and save it to see history</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 20 }}>
            {history.map((item) => (
              <div key={item.id} className="card" style={{ padding: 24, borderLeft: '2px solid var(--blue)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <h2 style={{ margin: 0, color: 'var(--blue)', fontSize: '1.2rem', textTransform: 'uppercase' }}>TICKER: {item.ticker}</h2>
                    <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: '0.85rem' }}>TIMESTAMP: {new Date(item.created_at).toLocaleString()}</p>
                  </div>
                  <button className="button outline" style={{ height: 36, padding: '0 12px', fontSize: '0.8rem', color: 'var(--red)', borderColor: 'var(--red)' }} onClick={() => handleDelete(item.id)}>
                    [ DELETE_RECORD ]
                  </button>
                </div>
                <div style={{ display: 'grid', gap: 8, marginTop: 18, borderTop: '1px solid var(--border-light)', paddingTop: 12 }}>
                  <p style={{ margin: 0, color: 'var(--cyan)' }}>STOCK_PRICE: ₹{item.stock_price}</p>
                  <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 4 }}>
                    <span style={{ color: 'var(--text)' }}>BS: ₹{item.bs_price.toFixed(4)}</span>
                    <span style={{ color: 'var(--text)' }}>FD: ₹{item.fd_price.toFixed(4)}</span>
                    <span style={{ color: 'var(--text)' }}>MC: ₹{item.mc_price.toFixed(4)}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 4, color: 'var(--muted)', fontSize: '0.85rem' }}>
                    <span>Δ: {item.greeks?.delta?.toFixed(4)}</span>
                    <span>ν: {item.greeks?.vega?.toFixed(4)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default History;