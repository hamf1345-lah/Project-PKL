import React from 'react';
import { CheckCircle2, XCircle, Clock, Database, AlertCircle } from 'lucide-react';

const ResultDisplay = ({ result, loading }) => {
  if (loading) {
    return (
      <div className="card" style={{textAlign: 'center', padding: '3rem'}}>
        <div className="loader" style={{margin: '0 auto 1rem', width: '40px', height: '40px'}}></div>
        <p>Executing API Test...</p>
      </div>
    );
  }

  if (!result) return null;

  const { passed, checks, response, error } = result;

  return (
    <div className="result-section">
      <div className={`card ${passed ? 'border-success' : 'border-error'}`} style={{borderLeft: `4px solid ${passed ? 'var(--success)' : 'var(--error)'}`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
            {passed ? (
              <CheckCircle2 color="var(--success)" size={32} />
            ) : (
              <XCircle color="var(--error)" size={32} />
            )}
            <div>
              <h2 style={{margin: 0}}>{passed ? 'PASSED' : 'FAILED'}</h2>
              <p style={{fontSize: '0.875rem', color: 'var(--text-muted)'}}>Test execution completed</p>
            </div>
          </div>
          <div style={{display: 'flex', gap: '1rem'}}>
             <div className="badge badge-secondary" style={{display: 'flex', alignItems: 'center', gap: '4px'}}>
               <Clock size={12}/> {result.duration}ms
             </div>
             <div className={`badge ${response?.status >= 200 && response?.status < 300 ? 'badge-passed' : 'badge-failed'}`}>
               Status: {response?.status || 'N/A'}
             </div>
          </div>
        </div>

        <div className="input-group">
          <label>Checklist Results</label>
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            {checks.map((check, i) => (
              <div key={i} className="rule-item" style={{justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  {check.passed ? <CheckCircle2 size={16} color="var(--success)"/> : <XCircle size={16} color="var(--error)"/>}
                  <span>{check.message}</span>
                </div>
                {!check.passed && <span style={{fontSize: '0.75rem', color: 'var(--error)'}}>{check.error}</span>}
              </div>
            ))}
          </div>
        </div>

        {error && (
          <div className="rule-item" style={{background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)'}}>
            <AlertCircle size={16} color="var(--error)"/>
            <span style={{color: 'var(--error)'}}>{error}</span>
          </div>
        )}

        <div className="input-group" style={{marginTop: '2rem'}}>
          <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <Database size={14}/> Response Body
          </label>
          <pre>
            {JSON.stringify(response?.data, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
