# Pokémon Explorer - API Data Display Application

A full-stack web application that fetches and displays Pokémon data from the free PokeAPI. Built with Vite (React frontend) and Node.js + Express (backend).

## Features

- 🎯 **Data Fetching**: Integrates with the free PokeAPI to fetch Pokémon information
- 🎨 **Modern UI**: Beautiful, responsive design with glassmorphism effects
- 🔍 **Search Functionality**: Real-time search through Pokémon names
- 📄 **Pagination**: Navigate through large datasets efficiently
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Performance**: Optimized with debounced search and efficient data loading
- 🎭 **Error Handling**: Graceful error states and loading indicators

## Tech Stack

### Frontend
- **Vite** - Fast build tool and dev server
- **React 18** - Modern React with hooks
- **CSS3** - Custom styling with modern features (backdrop-filter, gradients)

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Axios** - HTTP client for API calls
- **CORS** - Cross-origin resource sharing

### API
- **PokeAPI** - Free Pokémon database API (https://pokeapi.co/)

## Project Structure

```
├── backend/                 # Express server
│   ├── package.json        # Backend dependencies
│   └── server.js          # Express server with API routes
├── frontend/               # Vite React app
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── PokemonCard.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── Pagination.jsx
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── package.json       # Frontend dependencies
│   ├── vite.config.js     # Vite configuration
│   └── index.html         # HTML template
├── package.json            # Root package.json with scripts
└── README.md              # This file
```

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd api-data-display-app
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

   Or install manually:
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend && npm install
   
   # Install frontend dependencies
   cd ../frontend && npm install
   ```

## Running the Application

### Development Mode (Recommended)
Run both frontend and backend simultaneously:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend dev server on http://localhost:3000

### Run Separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

### Production Build
```bash
npm run build
```

## API Endpoints

### Backend Routes

- `GET /api/pokemon` - Get paginated list of Pokémon
  - Query parameters:
    - `offset`: Number of items to skip (default: 0)
    - `limit`: Number of items per page (default: 20)
    - `search`: Search term for filtering Pokémon names

- `GET /api/pokemon/:id` - Get specific Pokémon by ID

- `GET /api/health` - Health check endpoint

### Frontend Proxy

The frontend is configured to proxy `/api` requests to the backend server automatically.

## Features in Detail

### 1. Data Display
- Shows 20 Pokémon per page by default
- Displays comprehensive information:
  - Pokémon image
  - Name and types
  - Height and weight
  - Base stats (HP, Attack, Defense, Speed)
  - Abilities

### 2. Search Functionality
- Real-time search with 500ms debouncing
- Searches through Pokémon names
- Automatically resets pagination when searching

### 3. Pagination
- Smart pagination with ellipsis for large datasets
- Previous/Next navigation
- Current page highlighting
- Smooth scroll to top on page change

### 4. Error Handling
- Graceful error display with retry options
- Loading states with animated spinner
- Fallback images for missing Pokémon sprites

### 5. Responsive Design
- Mobile-first approach
- Grid layout that adapts to screen size
- Touch-friendly interface elements

## Customization

### Changing the API
To use a different API instead of PokeAPI:

1. Update the `POKE_API_BASE` constant in `backend/server.js`
2. Modify the data transformation logic in the API routes
3. Update the frontend components to match the new data structure

### Styling
The application uses modern CSS features:
- CSS Grid for responsive layouts
- CSS Custom Properties for theming
- Backdrop-filter for glassmorphism effects
- CSS animations and transitions

## Performance Optimizations

- **Debounced Search**: Prevents excessive API calls while typing
- **Efficient Pagination**: Only loads necessary data per page
- **Image Fallbacks**: Handles missing images gracefully
- **Lazy Loading**: Components render only when needed

## Browser Support

- Chrome 88+
- Firefox 87+
- Safari 14+
- Edge 88+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [PokeAPI](https://pokeapi.co/) for providing the free Pokémon data
- [Vite](https://vitejs.dev/) for the excellent build tool
- [React](https://reactjs.org/) for the component library
