import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BrowseIdeas from './pages/BrowseIdeas';
import SubmitIdea from './pages/SubmitIdea';
import IdeaDetails from './pages/IdeaDetails';
import AuthProvider from './context/AuthContext';
import IdeasProvider from './context/IdeasContext';

function App() {
  return (
    <AuthProvider>
      <IdeasProvider>
        <BrowserRouter>
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<BrowseIdeas />} />
              <Route path="/submit" element={<SubmitIdea />} />
              <Route path="/idea/:id" element={<IdeaDetails />} />
            </Routes>
          </AnimatePresence>
        </BrowserRouter>
      </IdeasProvider>
    </AuthProvider>
  );
}

export default App;
