import Player from './Player';
import players from './players';

const gridStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '1.5rem',
  justifyItems: 'center',
  width: '100%'
};

const PlayersList = () => (
  <div style={gridStyles}>
    {players.map((player) => (
      <Player key={`${player.name}-${player.jerseyNumber}`} {...player} />
    ))}
  </div>
);

export default PlayersList;

