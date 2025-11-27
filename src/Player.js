import Card from 'react-bootstrap/Card';

const cardStyles = {
  width: '300px',
  margin: '1rem',
  borderRadius: '1.25rem',
  boxShadow: '0 10px 25px rgba(18, 38, 63, 0.2)',
  overflow: 'hidden',
  border: 'none',
  background: 'linear-gradient(145deg, #ffffff 0%, #f5f7fb 100%)'
};

const imageStyles = {
  height: '260px',
  objectFit: 'cover'
};

const badgeStyles = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem',
  padding: '0.15rem 0.65rem',
  backgroundColor: '#e3f2fd',
  color: '#0d47a1',
  borderRadius: '999px',
  fontSize: '0.75rem',
  fontWeight: 600
};

const Player = ({ name, team, nationality, jerseyNumber, age, image }) => (
  <Card style={cardStyles}>
    <Card.Img variant="top" src={image} alt={`Portrait de ${name}`} style={imageStyles} />
    <Card.Body>
      <Card.Title>{name}</Card.Title>
      <Card.Text>
        <span style={badgeStyles}>#{jerseyNumber}</span>
      </Card.Text>
      <Card.Text>
        <strong>Équipe :</strong> {team}
      </Card.Text>
      <Card.Text>
        <strong>Nationalité :</strong> {nationality}
      </Card.Text>
      <Card.Text>
        <strong>Âge :</strong> {age} ans
      </Card.Text>
    </Card.Body>
  </Card>
);

Player.defaultProps = {
  name: 'Joueur mystère',
  team: 'Équipe inconnue',
  nationality: 'Planète football',
  jerseyNumber: 0,
  age: 18,
  image: 'https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?auto=compress&cs=tinysrgb&w=600'
};

export default Player;

