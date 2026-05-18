const CharacterCard = ({ character }) => {
  // Функция для получения цвета факультета
  const getHouseColor = (house) => {
    const colors = {
      'Gryffindor': '#ae0001',
      'Slytherin': '#1a472a',
      'Hufflepuff': '#ecb939',
      'Ravenclaw': '#0e1a40'
    };
    return colors[house] || '#666';
  };

  return (
    <div style={{
      border: `2px solid ${getHouseColor(character.house)}`,
      borderRadius: '16px',
      padding: '20px',
      margin: '16px',
      backgroundColor: '#fff',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      transition: 'transform 0.2s',
      width: '300px',
      display: 'inline-block',
      verticalAlign: 'top'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <h2 style={{ color: getHouseColor(character.house), marginBottom: '12px' }}>
        {character.name}
      </h2>
      
      <p><strong>🎭 Actor:</strong> {character.actor}</p>
      <p><strong>⚧ Gender:</strong> {character.gender}</p>
      <p><strong>🏠 House:</strong> {character.house || 'Unknown'}</p>
      <p><strong>🪄 Wand core:</strong> {character.wand?.core || 'Unknown'}</p>
      <p><strong>❤️ Alive:</strong> {character.alive ? 'Yes' : 'No'}</p>
      
      {character.hogwartsStudent && (
        <p><strong>📚 Student:</strong> Yes</p>
      )}
      {character.hogwartsStaff && (
        <p><strong>👨‍🏫 Staff:</strong> Yes</p>
      )}
    </div>
  );
};

export default CharacterCard;