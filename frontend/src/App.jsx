import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PokemonCard from './components/PokemonCard';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  const itemsPerPage = 20;

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(0); // Reset to first page when searching
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch Pokémon data
  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const offset = currentPage * itemsPerPage;
        const params = new URLSearchParams({
          offset: offset.toString(),
          limit: itemsPerPage.toString()
        });

        if (debouncedSearchTerm) {
          params.append('search', debouncedSearchTerm);
        }

        const response = await axios.get(`/api/pokemon?${params}`);
        
        setPokemon(response.data.results);
        setTotalCount(response.data.count);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch Pokémon data');
        console.error('Error fetching Pokémon:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [currentPage, debouncedSearchTerm]);

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  if (error) {
    return (
      <div className="container">
        <div className="header">
          <h1>Pokémon Explorer</h1>
          <p>Discover the world of Pokémon through the PokeAPI</p>
        </div>
        <div className="error">
          <h3>Error</h3>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            style={{
              marginTop: '15px',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '15px',
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Pokémon Explorer</h1>
        <p>Discover the world of Pokémon through the PokeAPI</p>
      </div>

      <SearchBar onSearch={handleSearch} value={searchTerm} />

      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
        </div>
      ) : (
        <>
          {pokemon.length === 0 ? (
            <div className="loading">
              <p>No Pokémon found matching your search.</p>
            </div>
          ) : (
            <>
              <div className="pokemon-grid">
                {pokemon.map((poke) => (
                  <PokemonCard key={poke.id} pokemon={poke} />
                ))}
              </div>

              {!debouncedSearchTerm && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;
