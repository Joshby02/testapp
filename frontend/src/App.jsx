import Header from './Header';
import TeamList from './TeamList';
import teamsData from './teamsData.json';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f5f5f5', minHeight: '100vh' }}>
      <Header />
      <TeamList teams={teamsData.teams} />
    </div>
  );
}

export default App;