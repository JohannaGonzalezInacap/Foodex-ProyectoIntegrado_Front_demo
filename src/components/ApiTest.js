import { useState } from 'react';
import { Button } from './ui/button';

export default function ApiTest() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleTest() {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('http://127.0.0.1:8000/swagger/', {
        method: 'GET',
        headers: { Origin: 'http://localhost:3000' },
        redirect: 'follow',
      });
      const text = await res.text();
      setResult({ status: res.status, ok: res.ok, length: text.length });
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mb-6">
      <Button onClick={handleTest} disabled={loading}>{loading ? 'Probando...' : 'Probar API'}</Button>
      {result && (
        <div className="mt-3 text-sm text-slate-700">
          {result.error ? (
            <div className="text-red-600">Error: {result.error}</div>
          ) : (
            <div>Respuesta: {result.status} — longitud del cuerpo: {result.length}</div>
          )}
        </div>
      )}
    </div>
  );
}
