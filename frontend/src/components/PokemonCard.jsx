import React from 'react';

const PokemonCard = ({ pokemon }) => {
  const getTypeColor = (type) => {
    const typeColors = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return typeColors[type] || '#A8A878';
  };

  return (
    <div className="pokemon-card">
      <img 
        src={pokemon.image} 
        alt={pokemon.name}
        className="pokemon-image"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/120x120/666/fff?text=?';
        }}
      />
      
      <h3 className="pokemon-name">{pokemon.name}</h3>
      
      <div className="pokemon-types">
        {pokemon.types.map((type, index) => (
          <span
            key={index}
            className="type-badge"
            style={{ backgroundColor: getTypeColor(type) }}
          >
            {type}
          </span>
        ))}
      </div>
      
      <div className="pokemon-stats">
        <div className="stat-item">
          <span>Height:</span>
          <span>{pokemon.height}m</span>
        </div>
        <div className="stat-item">
          <span>Weight:</span>
          <span>{pokemon.weight}kg</span>
        </div>
        <div className="stat-item">
          <span>HP:</span>
          <span>{pokemon.stats.find(s => s.name === 'hp')?.value || 'N/A'}</span>
        </div>
        <div className="stat-item">
          <span>Attack:</span>
          <span>{pokemon.stats.find(s => s.name === 'attack')?.value || 'N/A'}</span>
        </div>
        <div className="stat-item">
          <span>Defense:</span>
          <span>{pokemon.stats.find(s => s.name === 'defense')?.value || 'N/A'}</span>
        </div>
        <div className="stat-item">
          <span>Speed:</span>
          <span>{pokemon.stats.find(s => s.name === 'speed')?.value || 'N/A'}</span>
        </div>
      </div>
      
      {pokemon.abilities && pokemon.abilities.length > 0 && (
        <div style={{ marginTop: '15px', textAlign: 'center' }}>
          <small style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            Abilities: {pokemon.abilities.slice(0, 2).join(', ')}
            {pokemon.abilities.length > 2 && '...'}
          </small>
        </div>
      )}
    </div>
  );
};

export default PokemonCard;
