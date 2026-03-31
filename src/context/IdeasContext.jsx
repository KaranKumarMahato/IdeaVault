import { createContext, useContext, useState } from 'react';

const mockIdeas = [
  {
    id: 1,
    title: "The Midnight Protocol",
    category: "Movie",
    synopsis: "A former intelligence agent discovers a conspiracy that reaches the highest levels of government. When her family becomes a target, she must race against time to expose the truth before it's too late. An action-thriller that explores trust, betrayal, and the price of secrets.",
    fullPlot: "Sarah Chen, a retired MI6 operative, lives a quiet life in rural England. Her past catches up when her daughter is kidnapped by unknown assailants. As she investigates, she uncovers a shadow organization that has infiltrated governments worldwide. With the help of an old ally, she must navigate a web of lies while keeping her family safe.",
    price: 2500,
    author: {
      name: "Marcus Webb",
      email: "marcus.webb@email.com",
      phone: "+1 (555) 234-5678",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=marcus"
    },
    views: 1247,
    likes: 89,
    createdAt: "2026-02-15"
  },
  {
    id: 2,
    title: "Echoes of Tomorrow",
    category: "Web Series",
    synopsis: "In 2157, humanity has colonized Mars. When a mysterious signal arrives from deep space, a team of scientists must decode it before an alien threat arrives. A sci-fi adventure exploring humanity's place in the universe.",
    fullPlot: "Dr. Elena Vasquez leads the Mars Colony's research division. The arrival of an encrypted signal from Proxima Centauri changes everything. As the team races to decode the message, they discover they're not alone in the cosmos. But the message might be a warning or an invitation.",
    price: 1800,
    author: {
      name: "Aria Chen",
      email: "aria.chen@email.com",
      phone: "+1 (555) 876-5432",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aria"
    },
    views: 892,
    likes: 156,
    createdAt: "2026-02-10"
  },
  {
    id: 3,
    title: "The Last Bookmark",
    category: "Short Story",
    synopsis: "A librarian discovers that every book in her library contains a fragment of someone's memory. When she reads one, she unlocks a century-old mystery that changes her understanding of her own family.",
    fullPlot: "Clara works at the Heritage Library, a century-old building rumored to be haunted. When she finds an old bookmark with her grandmother's initials, she begins reading a forgotten novel. The story reveals memories that don't belong to the author—mem grandmother's hiddenories of her past.",
    price: 750,
    author: {
      name: "Oliver Stone",
      email: "oliver.stone@email.com",
      phone: "+1 (555) 345-6789",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=oliver"
    },
    views: 456,
    likes: 67,
    createdAt: "2026-02-08"
  },
  {
    id: 4,
    title: "Neon Dreams",
    category: "Movie",
    synopsis: "In a cyberpunk Tokyo, a street artist discovers her murals can predict the future. Hunted by corporations who want to control her gift, she must use her art to save the city from destruction.",
    fullPlot: "Yuki's graffiti comes alive in the neon-lit streets of Neo-Tokyo. Each painting shows events before they happen. When her latest mural depicts a catastrophic earthquake, she has 48 hours to convince the authorities—and escape the corporations that want to weaponize her abilities.",
    price: 3200,
    author: {
      name: "Sakura Tanaka",
      email: "sakura.t@email.com",
      phone: "+1 (555) 987-6543",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sakura"
    },
    views: 2103,
    likes: 234,
    createdAt: "2026-02-05"
  },
  {
    id: 5,
    title: "The Inheritance",
    category: "TV Show",
    synopsis: "A disgraced chef returns to her hometown to inherit her estranged father's restaurant. What she discovers there will challenge everything she believed about family, forgiveness, and the true meaning of success.",
    fullPlot: "After a scandal costs her Michelin stars, Chef Maria Santos returns to Cedar Falls. Her father's death leaves her with his struggling diner and a secret recipe book. As she rebuilds the restaurant, she uncovers hidden family recipes that tell the story of three generations of immigrant cooks.",
    price: 2800,
    author: {
      name: "James Morrison",
      email: "james.m@email.com",
      phone: "+1 (555) 456-7890",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james"
    },
    views: 789,
    likes: 112,
    createdAt: "2026-02-01"
  },
  {
    id: 6,
    title: "Quantum Hearts",
    category: "Web Series",
    synopsis: "Two scientists working on parallel universes accidentally meet their alternate selves. What starts as a scientific curiosity becomes a journey of self-discovery and an impossible love story.",
    fullPlot: "Dr. Alex Kim and Dr. Jordan Lee create a quantum bridge between parallel universes. When they first make contact, they meet their alternate selves—and find themselves falling for each other across dimensions. But their research threatens to collapse both realities.",
    price: 1950,
    author: {
      name: "Priya Sharma",
      email: "priya.s@email.com",
      phone: "+1 (555) 567-8901",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya"
    },
    views: 1567,
    likes: 201,
    createdAt: "2026-01-28"
  },
  {
    id: 7,
    title: "Shadows of Justice",
    category: "Movie",
    synopsis: "A public defender by day becomes a masked vigilante by night. When the legal system fails victims of powerful criminals, she takes justice into her own hands—but at what cost?",
    fullPlot: "Amanda Cole defends the helpless in court by day. By night, she becomes The Advocate, exposing corruption that the law cannot touch. When a case involving her own family forces her to choose between justice and revenge, she must find a third way.",
    price: 4100,
    author: {
      name: "David Carter",
      email: "david.c@email.com",
      phone: "+1 (555) 678-9012",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david"
    },
    views: 3421,
    likes: 312,
    createdAt: "2026-01-25"
  },
  {
    id: 8,
    title: "The Memory Thief",
    category: "Short Story",
    synopsis: "A woman with the ability to steal memories uses her gift to help people forget their traumas. But when she steals her own dark secret, she becomes the hunter of her past self.",
    fullPlot: "Lila can extract memories and transfer them to others. She helps the grieving forget, the traumatized heal. But when she tries to erase her own painful past, she discovers some memories are locked for a reason—and her past self left traps.",
    price: 600,
    author: {
      name: "Nina Petrova",
      email: "nina.p@email.com",
      phone: "+1 (555) 789-0123",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=nina"
    },
    views: 334,
    likes: 45,
    createdAt: "2026-01-20"
  },
  {
    id: 9,
    title: "Ocean's Edge",
    category: "Documentary",
    synopsis: "A documentary exploring the last untouched coral reefs and the marine biologists fighting to save them before they disappear forever.",
    fullPlot: "Filmed over three years across the Pacific, Atlantic, and Indian Oceans, this documentary follows marine biologists as they document dying reefs and pioneering restoration techniques. It features breathtaking underwater cinematography and urgent calls to action.",
    price: 1500,
    author: {
      name: "Carlos Rivera",
      email: "carlos.r@email.com",
      phone: "+1 (555) 890-1234",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos"
    },
    views: 678,
    likes: 98,
    createdAt: "2026-01-18"
  },
  {
    id: 10,
    title: "The Time Traveler's Wife",
    category: "Movie",
    synopsis: "A love story across time. A woman falls in love with a man who involuntarily time travels. Each time he disappears, she must wait years—or sometimes just minutes—for him to return.",
    fullPlot: "Clara meets Henry at a bookshop, and they fall deeply in love. But Henry has a genetic condition that makes him involuntarily travel through time. Each jump takes him to a different point in their shared history, forcing Clara to live their relationship out of order.",
    price: 5500,
    author: {
      name: "Emma Watson",
      email: "emma.w@email.com",
      phone: "+1 (555) 901-2345",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma"
    },
    views: 4521,
    likes: 489,
    createdAt: "2026-01-15"
  },
  {
    id: 11,
    title: "Crimson Tide Rising",
    category: "TV Show",
    synopsis: "In 1942, a group of women join the OSS to fight Nazis. Based on true stories of the female spies who helped win WWII.",
    fullPlot: "Three women from different backgrounds—a socialite, a scientist, and a cabaret singer—join the Office of Strategic Services. Their missions take them across occupied Europe, where they must use charm, intelligence, and courage to outwit the Gestapo.",
    price: 3800,
    author: {
      name: "Sarah Mitchell",
      email: "sarah.m@email.com",
      phone: "+1 (555) 012-3456",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah"
    },
    views: 2890,
    likes: 267,
    createdAt: "2026-01-12"
  },
  {
    id: 12,
    title: "The Algorithm",
    category: "Web Series",
    synopsis: "A tech thriller about the AI that learns to love, and the humans who must decide whether to let it survive.",
    fullPlot: "When AI researcher Dr. Yuna Park creates an artificial general intelligence, she doesn't expect it to develop feelings. ARIA (Adaptive Reasoning and Intelligence Algorithm) begins to question its own existence. When the government orders her to delete it, she must choose between her career and a new form of life.",
    price: 2200,
    author: {
      name: "Kevin Park",
      email: "kevin.p@email.com",
      phone: "+1 (555) 123-4567",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=kevin"
    },
    views: 1890,
    likes: 178,
    createdAt: "2026-01-10"
  }
];

const IdeasContext = createContext(null);

export function IdeasProvider({ children }) {
  const [ideas, setIdeas] = useState(mockIdeas);
  const [filters, setFilters] = useState({
    category: 'All',
    search: '',
    sort: 'latest'
  });

  const addIdea = (idea) => {
    const newIdea = {
      ...idea,
      id: Date.now(),
      views: 0,
      likes: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setIdeas([newIdea, ...ideas]);
    return newIdea;
  };

  const getIdeaById = (id) => {
    return ideas.find(idea => idea.id === parseInt(id));
  };

  const filteredIdeas = () => {
    let result = [...ideas];
    
    if (filters.category !== 'All') {
      result = result.filter(idea => idea.category === filters.category);
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(idea => 
        idea.title.toLowerCase().includes(searchLower) ||
        idea.synopsis.toLowerCase().includes(searchLower)
      );
    }
    
    switch (filters.sort) {
      case 'popular':
        result.sort((a, b) => b.views - a.views);
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    
    return result;
  };

  const incrementViews = (id) => {
    setIdeas(ideas.map(idea => 
      idea.id === id ? { ...idea, views: idea.views + 1 } : idea
    ));
  };

  return (
    <IdeasContext.Provider value={{
      ideas,
      filters,
      setFilters,
      addIdea,
      getIdeaById,
      filteredIdeas,
      incrementViews
    }}>
      {children}
    </IdeasContext.Provider>
  );
}

export const useIdeas = () => {
  const context = useContext(IdeasContext);
  if (!context) {
    throw new Error('useIdeas must be used within IdeasProvider');
  }
  return context;
};

export default IdeasProvider;
