const { useState, useEffect } = React;

function TicketForm({ onNewTicket }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('http://localhost:3001/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    });
    const ticket = await res.json();
    setTitle('');
    setDescription('');
    onNewTicket(ticket);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Ticket</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
      <button type="submit">Submit</button>
    </form>
  );
}

function TicketTable({ tickets }) {
  return (
    <table>
      <thead>
        <tr><th>ID</th><th>Title</th><th>Description</th><th>Created At</th></tr>
      </thead>
      <tbody>
        {tickets.map(t => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td>{t.description}</td>
            <td>{new Date(t.created_at).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function App() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/tickets')
      .then(res => res.json())
      .then(setTickets);
  }, []);

  function addTicket(ticket) {
    setTickets([ticket, ...tickets]);
  }

  return (
    <div>
      <TicketForm onNewTicket={addTicket} />
      <h2>Admin Dashboard</h2>
      <TicketTable tickets={tickets} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
