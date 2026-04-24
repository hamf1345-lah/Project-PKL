import React, { useState } from 'react';
import QAForm from './components/QAForm';
import ResultDisplay from './components/ResultDisplay';
import { Play, ShieldCheck } from 'lucide-react';

function App() {
  const [config, setConfig] = useState({
    url: '',
    method: 'GET',
    headers: [{ key: 'Content-Type', value: 'application/json' }],
    bodyType: 'json', // 'json' or 'form-data'
    body: '',
    formData: [{ key: '', value: '' }],
    validation: {
      status: 200,
      schema: []
    }
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const getValueByPath = (obj, path) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  };

  const runTest = async () => {
    if (!config.url) {
      alert("Please enter a URL first!");
      return;
    }

    setLoading(true);
    setResult(null);
    const startTime = Date.now();

    const headers = {};
    config.headers.forEach(h => {
      if (h.key) headers[h.key] = h.value;
    });

    try {
      let requestBody = undefined;
      const finalHeaders = { ...headers };

      if (config.method !== 'GET') {
        if (config.bodyType === 'json') {
          requestBody = config.body;
          if (!finalHeaders['Content-Type']) {
            finalHeaders['Content-Type'] = 'application/json';
          }
        } else if (config.bodyType === 'form-data') {
          const params = new URLSearchParams();
          config.formData.forEach(item => {
            if (item.key) params.append(item.key, item.value);
          });
          requestBody = params;
          // URLSearchParams automatically sets Content-Type to application/x-www-form-urlencoded
        }
      }

      const response = await fetch(config.url, {
        method: config.method,
        headers: finalHeaders,
        body: requestBody
      });

      const duration = Date.now() - startTime;
      let data = null;
      try {
        data = await response.json();
      } catch (e) {
        data = { error: "Failed to parse JSON response" };
      }

      // Start checks
      const checks = [];
      
      // 1. Status Check
      const statusPassed = response.status === config.validation.status;
      checks.push({
        message: `Status Code is ${config.validation.status}`,
        passed: statusPassed,
        error: !statusPassed ? `Expected ${config.validation.status}, got ${response.status}` : null
      });

      // 2. Schema Check
      config.validation.schema.forEach(rule => {
        if (!rule.key) return;
        
        const value = getValueByPath(data, rule.key);
        let typePassed = false;
        const actualType = Array.isArray(value) ? 'array' : typeof value;

        if (rule.type === 'array') {
          typePassed = Array.isArray(value);
        } else if (rule.type === 'object') {
          typePassed = value !== null && typeof value === 'object' && !Array.isArray(value);
        } else {
          typePassed = typeof value === rule.type;
        }

        checks.push({
          message: `Field "${rule.key}" is ${rule.type}`,
          passed: typePassed,
          error: !typePassed ? `Expected ${rule.type}, got ${actualType}` : null
        });
      });

      const allPassed = checks.every(c => c.passed);

      setResult({
        passed: allPassed,
        duration,
        checks,
        response: {
          status: response.status,
          data
        }
      });
    } catch (err) {
      setResult({
        passed: false,
        duration: Date.now() - startTime,
        checks: [{ message: "Request Execution", passed: false, error: err.message }],
        error: "Failed to connect to the server (Check CORS or URL validity)"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1><ShieldCheck size={48} style={{verticalAlign: 'middle', marginRight: '10px', color: 'var(--primary)'}}/> QA-Flow</h1>
        <p>Advanced API Testing & Automated Validation Engine</p>
      </header>

      <main>
        <QAForm config={config} setConfig={setConfig} />
        
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '2rem'}}>
          <button 
            className="btn-primary" 
            style={{padding: '1rem 3rem', fontSize: '1.25rem', borderRadius: '999px'}}
            onClick={runTest}
            disabled={loading}
          >
            {loading ? <div className="loader"></div> : <Play size={20} fill="currentColor"/>}
            {loading ? 'RUNNING TEST...' : 'EXECUTE TEST'}
          </button>
        </div>

        <ResultDisplay result={result} loading={loading} />
      </main>

      <footer style={{textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)', fontSize: '0.875rem'}}>
        <p>&copy; 2024 QA-Flow. Powered by React & Modern Web Standards.</p>
      </footer>
    </div>
  );
}

export default App;
