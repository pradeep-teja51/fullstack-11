// Experiment 11 - StudentList with useEffect + Axios CRUD
import { useState, useEffect } from 'react';
import { getAll, create, remove } from './studentService';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');

  // Fetch on mount
  useEffect(() => {
    getAll()
      .then(res  => { setStudents(res.data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    const res = await create({ name, email });
    setStudents(prev => [...prev, res.data]);
    setName(''); setEmail('');
  };

  const handleDelete = async (id) => {
    await remove(id);
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Students (API)</h2>

      <input value={name}  onChange={e => setName(e.target.value)}  placeholder="Name"  />
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={{ marginLeft: '8px' }} />
      <button onClick={handleAdd} style={{ marginLeft: '8px' }}>Add</button>

      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} - {s.email}
            <button onClick={() => handleDelete(s.id)} style={{ marginLeft: '8px' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
