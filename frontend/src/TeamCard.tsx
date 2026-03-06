function TeamCard({ team }: { team: { school: string; name: string; city: string; state: string } }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '1rem',
      margin: '0.5rem',
      width: '200px',
      boxShadow: '2px 2px 6px rgba(0,0,0,0.1)',
      background: 'white'
    }}>
      <h3 style={{ margin: '0 0 0.5rem' }}>{team.school}</h3>
      <p style={{ margin: '0.2rem 0' }}>🐾 {team.name}</p>
      <p style={{ margin: '0.2rem 0', color: '#555' }}>📍 {team.city}, {team.state}</p>
    </div>
  );
}

export default TeamCard;