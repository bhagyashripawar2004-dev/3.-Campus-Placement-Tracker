import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:8080/api/applications';

function App() {
  const [apps, setApps] = useState([]);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [date, setDate] = useState('');
  const [search, setSearch] = useState('');

  const loadApplications = async () => {
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        const data = await res.json();
        setApps(data);
      }
    } catch (err) {
      console.error('Server connection error:', err);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        companyName: company.trim(),
        jobRole: role.trim(),
        appliedDate: date,
        status: 'Applied'
      })
    });

    if (res.ok) {
      setCompany('');
      setRole('');
      setDate('');
      loadApplications();
    }
  };

  const handleStatusChange = async (id, status) => {
    await fetch(`${API_URL}/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(status)
    });
    loadApplications();
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadApplications();
  };

  const filteredApps = apps.filter(
    (a) =>
      a.companyName.toLowerCase().includes(search.toLowerCase()) ||
      a.jobRole.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '820px', margin: '30px auto', fontFamily: 'sans-serif', padding: '0 15px' }}>
      <h2>Campus Placement & Application Tracker</h2>

      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
        <input
          placeholder="Company Name (e.g. Revature)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />
        <input
          placeholder="Role (e.g. Software Engineer)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <button type="submit">Add Entry</button>
      </form>

      <input
        placeholder="Filter by company or role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '15px', boxSizing: 'border-box' }}
      />

      <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
            <th>Company</th>
            <th>Role</th>
            <th>Applied Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredApps.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: 'center' }}>No applications recorded yet.</td></tr>
          ) : (
            filteredApps.map((item) => (
              <tr key={item.id}>
                <td>{item.companyName}</td>
                <td>{item.jobRole}</td>
                <td>{item.appliedDate}</td>
                <td>
                  <select value={item.status} onChange={(e) => handleStatusChange(item.id, e.target.value)}>
                    <option value="Applied">Applied</option>
                    <option value="Test Scheduled">Test Scheduled</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                  </select>
                </td>
                <td>
                  <button onClick={() => handleDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
