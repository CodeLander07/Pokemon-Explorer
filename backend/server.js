const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Pokémon API base URL
const POKE_API_BASE = 'https://pokeapi.co/api/v2';

// Route to get Pokémon list with pagination
app.get('/api/pokemon', async (req, res) => {
  try {
    const { offset = 0, limit = 20, search = '' } = req.query;
    
    // Get list of Pokémon
    const response = await axios.get(`${POKE_API_BASE}/pokemon?offset=${offset}&limit=${limit}`);
    
    let results = response.data.results;
    
    // Filter by search term if provided
    if (search) {
      results = results.filter(pokemon => 
        pokemon.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Get detailed information for each Pokémon
    const pokemonDetails = await Promise.all(
      results.map(async (pokemon) => {
        try {
          const detailResponse = await axios.get(pokemon.url);
          const data = detailResponse.data;
          
          return {
            id: data.id,
            name: data.name,
            image: data.sprites.front_default,
            types: data.types.map(type => type.type.name),
            height: data.height / 10, // Convert to meters
            weight: data.weight / 10, // Convert to kg
            abilities: data.abilities.map(ability => ability.ability.name),
            stats: data.stats.map(stat => ({
              name: stat.stat.name,
              value: stat.base_stat
            }))
          };
        } catch (error) {
          console.error(`Error fetching details for ${pokemon.name}:`, error.message);
          return null;
        }
      })
    );
    
    // Filter out any failed requests
    const validPokemon = pokemonDetails.filter(pokemon => pokemon !== null);
    
    res.json({
      count: response.data.count,
      next: response.data.next,
      previous: response.data.previous,
      results: validPokemon
    });
    
  } catch (error) {
    console.error('Error fetching Pokémon data:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch Pokémon data',
      message: error.message 
    });
  }
});

// Route to get a specific Pokémon by ID
app.get('/api/pokemon/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${POKE_API_BASE}/pokemon/${id}`);
    const data = response.data;
    
    const pokemon = {
      id: data.id,
      name: data.name,
      image: data.sprites.front_default,
      types: data.types.map(type => type.type.name),
      height: data.height / 10,
      weight: data.weight / 10,
      abilities: data.abilities.map(ability => ability.ability.name),
      stats: data.stats.map(stat => ({
        name: stat.stat.name,
        value: stat.base_stat
      }))
    };
    
    res.json(pokemon);
    
  } catch (error) {
    console.error(`Error fetching Pokémon ${req.params.id}:`, error.message);
    res.status(404).json({ 
      error: 'Pokémon not found',
      message: error.message 
    });
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
