import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import CharacterCard from './components/CharacterCard';
import SearchBar from './components/SearchBar';

function App() {
  const [characters, setCharacters] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Загрузка данных из API
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get('https://hp-api.onrender.com/api/characters');
        setCharacters(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load characters. Please try again later.');
        console.error('API Error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  // Фильтрация с использованием useMemo (кэширует результат)
  const filteredCharacters = useMemo(() => {
    if (searchTerm.trim() === '') {
      return characters;
    }
    return characters.filter(character =>
      character.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, characters]);

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        fontSize: '2.5rem',
        color: '#1a472a',
        marginBottom: '8px'
      }}>
        Harry Potter Universe ⚡
      </h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '32px' }}>
        View all characters from the Harry Potter universe
      </p>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        isLoading={isLoading}
      />

      {error && (
        <div style={{
          backgroundColor: '#fee',
          border: '1px solid #fcc',
          borderRadius: '8px',
          padding: '12px',
          color: '#c00',
          textAlign: 'center'
        }}>
          {error}
        </div>
      )}

      {!isLoading && !error && (
        <div style={{ textAlign: 'center' }}>
          {filteredCharacters.map((character, index) => (
            <CharacterCard key={index} character={character} />
          ))}
          
          {filteredCharacters.length === 0 && (
            <div style={{ padding: '40px', color: '#999' }}>
              😢 No characters found for "{searchTerm}"
            </div>
          )}
        </div>
      )}

      {isLoading && (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <div style={{ fontSize: '48px' }}>🪄</div>
          <p>Loading magical characters...</p>
        </div>
      )}
    </div>
  );
}

export default App;