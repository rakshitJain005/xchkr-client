import React, { useState } from 'react';
import './SearchForm.css';

export default function SearchForm() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [record, setRecord] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const id = query.trim();
    if (!id) return;
    setLoading(true);
    setError('');
    setRecord(null);
    try {
      const res = await fetch(`https://xchkr-server.vercel.app/api/xchkr/${encodeURIComponent(id)}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data?.error || 'Record not found');
      }
      setRecord(data.record);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Recruiter Search</h1>
        <p className="subtitle">Search candidate by <strong>XCHK ID</strong> (e.g., XCHK-000001)</p>
        <form onSubmit={handleSubmit} className="formRow">
          <input
            className="input"
            placeholder="Enter XCHK ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="searchBtn" type="submit" disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </button>
        </form>
        {error && <div className="error">{error}</div>}

        {record && (
          <div className="resultWrap">
            <div className="resultHeader">
              <div className="badge">{record.xchkrId}</div>
            </div>

            <div className="resultGrid">
              <div className="resultCard">
                <h2 className="sectionTitle">Personal & I‑94</h2>
                <div className="fieldRow"><span className="fieldLabel">First Name</span><span className="fieldValue">{record.firstName || '-'}</span></div>
                <div className="fieldRow"><span className="fieldLabel">Last Name</span><span className="fieldValue">{record.lastName || '-'}</span></div>
                <div className="fieldRow"><span className="fieldLabel">Date of Birth</span><span className="fieldValue">{record.dateOfBirth || '-'}</span></div>
                <div className="fieldRow"><span className="fieldLabel">Passport Number</span><span className="fieldValue">{record.passportNumber || '-'}</span></div>
                <div className="fieldRow"><span className="fieldLabel">Citizenship</span><span className="fieldValue">{record.citizenship || '-'}</span></div>
                <div className="divider" />
                <div className="fieldRow"><span className="fieldLabel">I‑94 Number</span><span className="fieldValue">{record.i98Number || '-'}</span></div>
                <div className="fieldRow"><span className="fieldLabel">Issue Date</span><span className="fieldValue">{record.issueDate || '-'}</span></div>
                <div className="fieldRow"><span className="fieldLabel">Expiry Date</span><span className="fieldValue">{record.expiryDate || '-'}</span></div>
                <div className="fieldRow"><span className="fieldLabel">Class of Admission</span><span className="fieldValue">{record.classOfAdmission || '-'}</span></div>
              </div>

              <div className="resultCard">
                <h2 className="sectionTitle">LinkedIn</h2>
                {(record.linkedInName || record.linkedInEmail || record.linkedInPicture) ? (
                  <div className="liRow">
                    {record.linkedInPicture ? (
                      <img className="liAvatar" src={record.linkedInPicture} alt={record.linkedInName} />
                    ) : (
                      <div className="liAvatarFallback">{(record.linkedInName || 'U').charAt(0).toUpperCase()}</div>
                    )}
                    <div>
                      <div className="liName">{record.linkedInName || '-'}</div>
                      <div className="liEmail">{record.linkedInEmail || '-'}</div>
                    </div>
                  </div>
                ) : (
                  <div className="liEmpty">No LinkedIn details on file.</div>
                )}
              </div>
            </div>

            <div className="metaRow">
              <span className="metaLabel">Created At</span>
              <span className="metaValue">{record.createdAt || '-'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}