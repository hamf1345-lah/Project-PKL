import React from 'react';
import { Plus, Trash2, Globe, Key, FileJson, Settings2 } from 'lucide-react';

const QAForm = ({ config, setConfig }) => {
  const addHeader = () => {
    setConfig({
      ...config,
      headers: [...config.headers, { key: '', value: '' }]
    });
  };

  const removeHeader = (index) => {
    const newHeaders = config.headers.filter((_, i) => i !== index);
    setConfig({ ...config, headers: newHeaders });
  };

  const updateHeader = (index, field, val) => {
    const newHeaders = [...config.headers];
    newHeaders[index][field] = val;
    setConfig({ ...config, headers: newHeaders });
  };

  const addFormData = () => {
    setConfig({
      ...config,
      formData: [...config.formData, { key: '', value: '' }]
    });
  };

  const removeFormData = (index) => {
    const newFormData = config.formData.filter((_, i) => i !== index);
    setConfig({ ...config, formData: newFormData });
  };

  const updateFormData = (index, field, val) => {
    const newFormData = [...config.formData];
    newFormData[index][field] = val;
    setConfig({ ...config, formData: newFormData });
  };

  const addSchemaRule = () => {
    setConfig({
      ...config,
      validation: {
        ...config.validation,
        schema: [...config.validation.schema, { key: '', type: 'string' }]
      }
    });
  };

  const removeSchemaRule = (index) => {
    const newSchema = config.validation.schema.filter((_, i) => i !== index);
    setConfig({
      ...config,
      validation: { ...config.validation, schema: newSchema }
    });
  };

  const updateSchemaRule = (index, field, val) => {
    const newSchema = [...config.validation.schema];
    newSchema[index][field] = val;
    setConfig({
      ...config,
      validation: { ...config.validation, schema: newSchema }
    });
  };

  return (
    <div className="qa-form">
      <div className="card">
        <h2><Globe size={20} style={{marginRight: '8px'}}/> Request Configuration</h2>
        
        <div className="row" style={{marginTop: '1.5rem'}}>
          <div style={{width: '120px'}}>
            <label>Method</label>
            <select 
              value={config.method} 
              onChange={e => setConfig({...config, method: e.target.value})}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>
          <div className="flex-1">
            <label>API URL</label>
            <input 
              type="text" 
              placeholder="https://api.example.com/v1/resource" 
              value={config.url}
              onChange={e => setConfig({...config, url: e.target.value})}
            />
          </div>
        </div>

        <div className="input-group">
          <label style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span><Key size={14}/> Headers</span>
            <button className="btn-outline" onClick={addHeader} style={{padding: '0.25rem 0.5rem', fontSize: '0.75rem'}}>
              <Plus size={14}/> Add Header
            </button>
          </label>
          {config.headers.map((h, i) => (
            <div className="row" key={i}>
              <input 
                className="flex-1" 
                placeholder="Key" 
                value={h.key} 
                onChange={e => updateHeader(i, 'key', e.target.value)}
              />
              <input 
                className="flex-1" 
                placeholder="Value" 
                value={h.value} 
                onChange={e => updateHeader(i, 'value', e.target.value)}
              />
              <button className="btn-danger" onClick={() => removeHeader(i)}>
                <Trash2 size={16}/>
              </button>
            </div>
          ))}
        </div>

        {config.method !== 'GET' && (
          <div className="input-group">
            <label style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span><FileJson size={14}/> Request Body</span>
              <div className="tab-group" style={{display: 'flex', gap: '4px'}}>
                <button 
                  className={`btn-tab ${config.bodyType === 'json' ? 'active' : ''}`}
                  onClick={() => setConfig({...config, bodyType: 'json'})}
                >JSON</button>
                <button 
                  className={`btn-tab ${config.bodyType === 'form-data' ? 'active' : ''}`}
                  onClick={() => setConfig({...config, bodyType: 'form-data'})}
                >Form Data</button>
              </div>
            </label>

            {config.bodyType === 'json' ? (
              <textarea 
                rows="5" 
                placeholder='{ "key": "value" }'
                value={config.body}
                onChange={e => setConfig({...config, body: e.target.value})}
                style={{fontFamily: 'monospace', marginTop: '0.5rem'}}
              ></textarea>
            ) : (
              <div className="form-data-list" style={{marginTop: '0.5rem'}}>
                {config.formData.map((f, i) => (
                  <div className="row" key={i}>
                    <input 
                      className="flex-1" 
                      placeholder="Key" 
                      value={f.key} 
                      onChange={e => updateFormData(i, 'key', e.target.value)}
                    />
                    <input 
                      className="flex-1" 
                      placeholder="Value" 
                      value={f.value} 
                      onChange={e => updateFormData(i, 'value', e.target.value)}
                    />
                    <button className="btn-danger" onClick={() => removeFormData(i)}>
                      <Trash2 size={16}/>
                    </button>
                  </div>
                ))}
                <button className="btn-outline" onClick={addFormData} style={{marginTop: '0.5rem', width: '100%', fontSize: '0.8125rem'}}>
                  <Plus size={14}/> Add Form Parameter
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="card">
        <h2><Settings2 size={20} style={{marginRight: '8px'}}/> Acceptance Criteria</h2>
        
        <div className="input-group" style={{marginTop: '1.5rem'}}>
          <label>Expected Status Code</label>
          <input 
            type="number" 
            placeholder="200" 
            value={config.validation.status}
            onChange={e => setConfig({...config, validation: {...config.validation, status: parseInt(e.target.value)}})}
          />
        </div>

        <div className="input-group">
          <label style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span>Response Schema Validation</span>
            <button className="btn-outline" onClick={addSchemaRule} style={{padding: '0.25rem 0.5rem', fontSize: '0.75rem'}}>
              <Plus size={14}/> Add Field Rule
            </button>
          </label>
          {config.validation.schema.map((rule, i) => (
            <div className="rule-item" key={i}>
              <input 
                className="flex-1" 
                placeholder="Field Name (e.g. data.name)" 
                value={rule.key}
                onChange={e => updateSchemaRule(i, 'key', e.target.value)}
              />
              <select 
                style={{width: '120px'}}
                value={rule.type}
                onChange={e => updateSchemaRule(i, 'type', e.target.value)}
              >
                <option value="string">String</option>
                <option value="number">Number</option>
                <option value="boolean">Boolean</option>
                <option value="object">Object</option>
                <option value="array">Array</option>
              </select>
              <button className="btn-danger" onClick={() => removeSchemaRule(i)}>
                <Trash2 size={16}/>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QAForm;
