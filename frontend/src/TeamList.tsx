import TeamCard from './TeamCard';

function TeamList({ teams }: { teams: { school: string; name: string; city: string; state: string }[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', padding: '1rem' }}>
      {teams.map((team: { school: string; name: string; city: string; state: string }, index: number) => (
        <TeamCard key={index} team={team} />
      ))}
    </div>
  );
}

export default TeamList;