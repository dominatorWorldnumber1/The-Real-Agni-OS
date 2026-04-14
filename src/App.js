import React, { useState } from 'react';

const App = () => {
  // --- AUTHENTICATION STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  // --- CORE DASHBOARD STATE ---
  const [strawProcured, setStrawProcured] = useState(450); 
  const [newProcurementInput, setNewProcurementInput] = useState('');
  
  const [transactions, setTransactions] = useState([
    { id: 'TXN-901', farmer: 'Harpreet S.', amount: '2.4 Tonnes', status: 'In Transit', payment: '₹4,800' },
    { id: 'TXN-902', farmer: 'Amanpreet K.', amount: '1.8 Tonnes', status: 'Collected', payment: '₹3,600 (Paid via UPI)' },
  ]);

  const [startDest, setStartDest] = useState('Patiala Farms');
  const [endDest, setEndDest] = useState('Amritsar Processing Unit');
  const [calculatedRoute, setCalculatedRoute] = useState('');
  const [dispatchStatus, setDispatchStatus] = useState('');

  // --- DERIVED REACTIVE METRICS ---
  const co2Prevented = strawProcured * 1600; 
  const dieselOffset = strawProcured * 1608; 
  const trucksSaved = Math.floor(dieselOffset / 5000); 
  const armySavingsCr = ((dieselOffset * 171) / 10000000).toFixed(2); 
  const carbonCredits = Math.floor(co2Prevented / 1000); 
  const carbonMarketValue = carbonCredits * 85; 

  // --- ACTION HANDLERS ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'commander' && password === '1234') {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleAddProcurement = (e) => {
    e.preventDefault();
    const tonnesToAdd = parseFloat(newProcurementInput);
    if (isNaN(tonnesToAdd) || tonnesToAdd <= 0) return;

    const payoutAmount = tonnesToAdd * 1000 * 2; 
    alert(`UPI Webhook Triggered: ₹${payoutAmount.toLocaleString()} instantly credited to Vijay for ${tonnesToAdd} Tonnes of biomass.`);

    setStrawProcured(prev => prev + tonnesToAdd);
    
    const newTxn = {
      id: `TXN-90${transactions.length + 3}`,
      farmer: 'Vijay',
      amount: `${tonnesToAdd} Tonnes`,
      status: 'Collected',
      payment: `₹${payoutAmount.toLocaleString()} (Paid via UPI)`
    };
    
    setTransactions([newTxn, ...transactions]);
    setNewProcurementInput('');
  };

  const handleRouteSubmit = (e) => {
    e.preventDefault();
    if (startDest.toLowerCase().includes('patiala') && endDest.toLowerCase().includes('amritsar')) {
      setCalculatedRoute(`${startDest} ➔ Sirhind Mandi Checkpoint ➔ NH-44 Fast Corridor ➔ ${endDest} (Est. Time: 3h 15m)`);
    } else {
      setCalculatedRoute(`${startDest} ➔ Regional Logistics Hub ➔ ${endDest} (Est. Time: Calculated Live)`);
    }
  };

  // ==========================================
  // VIEW 1: LOGIN PAGE
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#0F172A', color: 'white', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ backgroundColor: '#1E293B', padding: '40px', borderRadius: '12px', width: '400px', textAlign: 'center', border: '1px solid #10B981', boxShadow: '0 0 20px rgba(16, 185, 129, 0.15)' }}>
          <h1 style={{ color: '#10B981', margin: '0 0 10px 0', fontSize: '2.5rem', letterSpacing: '2px' }}>AGNI OS</h1>
          <p style={{ color: '#94A3B8', marginBottom: '30px', fontSize: '0.9rem' }}>Defense Logistics Command Portal</p>
          
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input type="text" placeholder="Officer ID" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ padding: '12px', backgroundColor: '#0F172A', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
            <input type="password" placeholder="Secure Access Key" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: '12px', backgroundColor: '#0F172A', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
            <button type="submit" style={{ backgroundColor: '#10B981', color: '#0F172A', fontWeight: 'bold', padding: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '10px', fontSize: '1rem' }}>Authenticate</button>
          </form>

          {loginError && <p style={{ color: '#EF4444', marginTop: '15px', fontSize: '0.9rem' }}>Access Denied. Invalid Credentials.</p>}
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: MAIN DASHBOARD 
  // ==========================================
  return (
    <div style={{ padding: '30px', fontFamily: 'system-ui, sans-serif', backgroundColor: '#0F172A', color: 'white', minHeight: '100vh' }}>
      
      <header style={{ borderBottom: '2px solid #10B981', paddingBottom: '15px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#FFFFFF', margin: 0, fontSize: '1.8rem' }}>🔥 AGNI OS – From Stubble to Strategy</h1>
        <button onClick={() => setIsAuthenticated(false)} style={{ backgroundColor: 'transparent', color: '#EF4444', border: '1px solid #EF4444', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </header>

      {/* SECTION 1: Biomass Ingestion Tracker */}
      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ color: '#10B981', fontSize: '1.2rem', marginBottom: '15px' }}>Biomass Ingestion Tracker</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <div style={{ backgroundColor: '#1E293B', padding: '25px', borderRadius: '8px', textAlign: 'center', border: '1px solid #334155' }}>
            <h3 style={{ margin: 0, color: '#F8FAFC', fontSize: '1rem', marginBottom: '15px' }}>Total Straw Procured</h3>
            <p style={{ fontSize: '2.5rem', margin: 0, color: '#10B981' }}>{strawProcured.toLocaleString()}</p>
            <p style={{ margin: '5px 0 0 0', color: '#F8FAFC', fontSize: '0.9rem' }}>Tonnes</p>
          </div>
          <div style={{ backgroundColor: '#1E293B', padding: '25px', borderRadius: '8px', textAlign: 'center', border: '1px solid #334155' }}>
            <h3 style={{ margin: 0, color: '#F8FAFC', fontSize: '1rem', marginBottom: '15px' }}>CO₂ Prevented</h3>
            <p style={{ fontSize: '2.5rem', margin: 0, color: '#10B981' }}>{co2Prevented.toLocaleString()}</p>
            <p style={{ margin: '5px 0 0 0', color: '#F8FAFC', fontSize: '0.9rem' }}>Kg</p>
          </div>
          <div style={{ backgroundColor: '#1E293B', padding: '25px', borderRadius: '8px', textAlign: 'center', border: '1px solid #334155' }}>
            <h3 style={{ margin: 0, color: '#F8FAFC', fontSize: '1rem', marginBottom: '15px' }}>Farmer Injection Setup</h3>
            <form onSubmit={handleAddProcurement} style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <input type="number" value={newProcurementInput} onChange={(e) => setNewProcurementInput(e.target.value)} placeholder="Enter Tonnes" required style={{ width: '120px', padding: '10px', backgroundColor: '#0F172A', border: '1px solid #475569', color: 'white', borderRadius: '4px' }} />
              <button type="submit" style={{ backgroundColor: '#10B981', color: '#0F172A', fontWeight: 'bold', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer' }}>Procure & Pay</button>
            </form>
          </div>
        </div>
      </div>

      {/* SECTION 2: Income Generation & Economics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div style={{ backgroundColor: '#064E3B', padding: '20px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: 0, color: '#A7F3D0', fontSize: '1rem' }}>Army Fuel Budget Reduction</h3>
            <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: '#D1FAE5' }}>Replaced Winter Diesel Imports</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '1.8rem', margin: 0, fontWeight: 'bold', color: '#34D399' }}>₹ {armySavingsCr} Cr</p>
            <p style={{ margin: 0, fontSize: '0.8rem', color: '#A7F3D0' }}>Live Accrual Savings</p>
          </div>
        </div>
        
        <div style={{ backgroundColor: '#1E1B4B', padding: '20px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #3730A3' }}>
          <div>
            <h3 style={{ margin: 0, color: '#C7D2FE', fontSize: '1rem' }}>Open Carbon Market</h3>
            <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: '#E0E7FF' }}>Verified Carbon Credits: {carbonCredits.toLocaleString()}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '1.8rem', margin: 0, fontWeight: 'bold', color: '#818CF8' }}>₹ {carbonMarketValue.toLocaleString()}</p>
            <p style={{ margin: 0, fontSize: '0.8rem', color: '#C7D2FE' }}>Live Trading Value</p>
          </div>
        </div>
      </div>

      {/* SECTION 3: Operations & Routing */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Left Column: Routing & First-Mile */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ backgroundColor: '#1E293B', padding: '20px', borderRadius: '8px', border: '1px solid #334155' }}>
            <h2 style={{ marginTop: 0, color: '#38BDF8', fontSize: '1.2rem', marginBottom: '15px' }}>📍 Agni Smart Routing Engine</h2>
            <form onSubmit={handleRouteSubmit} style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              <input type="text" value={startDest} onChange={(e) => setStartDest(e.target.value)} placeholder="Start Destination" style={{ flex: 1, padding: '10px', backgroundColor: '#0F172A', border: '1px solid #475569', color: 'white', borderRadius: '4px' }} />
              <span style={{ color: '#94A3B8' }}>➔</span>
              <input type="text" value={endDest} onChange={(e) => setEndDest(e.target.value)} placeholder="End Destination" style={{ flex: 1, padding: '10px', backgroundColor: '#0F172A', border: '1px solid #475569', color: 'white', borderRadius: '4px' }} />
              <button type="submit" style={{ backgroundColor: '#0284C7', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Find Optimal Path</button>
            </form>
            {calculatedRoute && (
              <div style={{ marginTop: '15px', padding: '15px', backgroundColor: '#0F172A', borderLeft: '4px solid #38BDF8', borderRadius: '4px' }}>
                <p style={{ margin: 0, color: '#94A3B8', fontSize: '0.85rem' }}>Calculated Logistics Route:</p>
                <p style={{ margin: '5px 0 0 0', color: '#38BDF8' }}>{calculatedRoute}</p>
              </div>
            )}
          </div>

          <div style={{ backgroundColor: '#1E293B', padding: '20px', borderRadius: '8px', border: '1px solid #334155' }}>
            <h2 style={{ marginTop: 0, color: '#F8FAFC', fontSize: '1.1rem', marginBottom: '15px' }}>First-Mile Procurement (Punjab Zone)</h2>
            <div style={{ maxHeight: '250px', overflowY: 'auto' }}>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ color: '#94A3B8', borderBottom: '1px solid #334155', position: 'sticky', top: 0, backgroundColor: '#1E293B' }}>
                    <th style={{ paddingBottom: '10px' }}>ID</th>
                    <th style={{ paddingBottom: '10px' }}>Farmer</th>
                    <th style={{ paddingBottom: '10px' }}>Biomass</th>
                    <th style={{ paddingBottom: '10px' }}>Status</th>
                    <th style={{ paddingBottom: '10px' }}>Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((txn, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #334155' }}>
                      <td style={{ padding: '15px 0' }}>{txn.id}</td>
                      <td style={{ padding: '15px 0', fontWeight: txn.farmer === 'Vijay' ? 'bold' : 'normal' }}>{txn.farmer}</td>
                      <td style={{ padding: '15px 0' }}>{txn.amount}</td>
                      <td style={{ padding: '15px 0', color: '#10B981' }}>{txn.status}</td>
                      <td style={{ padding: '15px 0', color: '#94A3B8', fontSize: '0.9rem' }}>{txn.payment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Command Analytics */}
        <div style={{ backgroundColor: '#1E293B', padding: '25px', borderRadius: '8px', border: '1px solid #334155', height: 'fit-content' }}>
          <h2 style={{ color: '#10B981', fontSize: '1.2rem', marginTop: 0, marginBottom: '20px' }}>Command Analytics</h2>
          
          <div style={{ marginBottom: '15px' }}>
             <span style={{ color: '#F8FAFC' }}>Estimated Equivalent Diesel Offset: </span><br/>
             <span style={{ fontWeight: 'bold', color: '#FFFFFF', fontSize: '1.5rem' }}>{dieselOffset.toLocaleString()} Litres</span>
          </div>
          <div style={{ marginBottom: '30px' }}>
             <span style={{ color: '#F8FAFC' }}>Strategic Fuel Convoy Reduction: </span><br/>
             <span style={{ fontWeight: 'bold', color: '#FFFFFF', fontSize: '1.5rem' }}>{trucksSaved.toLocaleString()} Trucks</span>
          </div>
          
          <button onClick={() => setDispatchStatus('✓ Dispatch Approved: Green Coal en route to High-Altitude Area.')} style={{ backgroundColor: '#10B981', color: '#0F172A', fontWeight: 'bold', border: 'none', padding: '12px 20px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', justifyContent: 'center' }}>
            <span>🚛</span> Manual Dispatch Override
          </button>

          {dispatchStatus && (
            <div style={{ marginTop: '20px', padding: '10px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderLeft: '4px solid #10B981', borderRadius: '4px' }}>
              <p style={{ color: '#10B981', margin: 0, fontSize: '0.95rem' }}>{dispatchStatus}</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default App;