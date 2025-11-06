//App komponenten:
//här sätter vi upp routingen för vår applikation
//1 - hämtar json från backend med fetch
//2 - lagrar resultat i state (students)
//3 - har ett sökfält som filtrerar listan
//4 - returnerar jsx -> react bygger DOMen åt mig

import { useEffect, useState } from 'react';

export default function App() { 
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  

//körs en gång efter första render tack vare []
//hämta data från backend

useEffect(() => {
  fetch('/api/students') //via vite-proxy -> http://localhost:5000/api/students
  .then(res => {
    if (!res.ok) throw new Error('Något gick fel med nätverket' + res.status);
    return res.json();
  })
  .then(data => {
    setStudents(data);
    setLoading(false);

  })
  .catch(err => {
    console.error(err);
  setLoading(false);
  });
}, []); //[] = bara första render

//filtrera i minnet (enkelt men effektivt)

const filtered = students.filter(s =>
  `${s.firstName} ${s.lastName} ${s.email}`.toLowerCase().includes(q.toLowerCase())
);
if (loading) 
  return <p>Laddar...</p>

//JSX: ser ut som HTML men är JS (dä man kan skriva variabler)
//react skapar DOM -element utifrån detta

return (
  <main className="container">
    <h1>Students</h1>
    {/* Kontrollerad input: värdet kommer från q, uppdateras efter varje tagentryck */ }
    <input
    className="search"
    placeholder="Sök på namn eller e-post..."
    value={q}
  onChange={e => setQ(e.target.value)}
    />

    {/* lista med studenter */ }
    <ul className="list">
      {filtered.map(s => (
        <li key={s.id} className="card">
          <strong>{s.firstName} {s.lastName} </strong><br />
          <small>{s.email}</small>

        </li>
      ))}

    </ul>
  </main>
);

}



