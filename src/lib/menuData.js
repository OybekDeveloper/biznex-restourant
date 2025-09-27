export const restaurantInfo = {
  name: "Bella Vista",
  logo: "🍽️",
  rating: 4.8,
  deliveryTime: "25-35 min",
  customers: "1000+"
};

export const categories = [
  { 
    id: 'appetizers', 
    name: 'Appetizers', 
    emoji: '🥗', 
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop',
    count: 8,
    description: 'Fresh starters'
  },
  { 
    id: 'mains', 
    name: 'Main Courses', 
    emoji: '🍖', 
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    count: 12,
    description: 'Hearty meals'
  },
  { 
    id: 'pasta', 
    name: 'Pasta & Pizza', 
    emoji: '🍝', 
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    count: 6,
    description: 'Italian classics'
  },
  { 
    id: 'drinks', 
    name: 'Beverages', 
    emoji: '🥤', 
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop',
    count: 10,
    description: 'Fresh drinks'
  },
  { 
    id: 'desserts', 
    name: 'Desserts', 
    emoji: '🍰', 
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
    count: 5,
    description: 'Sweet treats'
  },
  { 
    id: 'salads', 
    name: 'Salads', 
    emoji: '🥙', 
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    count: 7,
    description: 'Healthy options'
  }
];

export const menuItems = {
  appetizers: [
    {
      id: 1,
      name: "Caesar Salad",
      price: 12,
      image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
      description: "Fresh romaine lettuce with parmesan cheese, croutons and our signature caesar dressing",
      ingredients: ["Romaine lettuce", "Parmesan cheese", "Croutons", "Caesar dressing", "Anchovies"],
      prepTime: "10 min",
      popular: true,
      rating: 4.9
    },
    {
      id: 2,
      name: "Buffalo Wings",
      price: 15,
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop",
      description: "Spicy buffalo chicken wings served with blue cheese dip and celery sticks",
      ingredients: ["Chicken wings", "Buffalo sauce", "Blue cheese", "Celery", "Ranch dressing"],
      prepTime: "15 min",
      popular: false,
      rating: 4.6
    },
    {
      id: 3,
      name: "Mozzarella Sticks",
      price: 10,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop",
      description: "Golden fried mozzarella cheese sticks with marinara dipping sauce",
      ingredients: ["Mozzarella cheese", "Breadcrumbs", "Marinara sauce", "Italian herbs"],
      prepTime: "8 min",
      popular: true,
      rating: 4.7
    },
    {
      id: 4,
      name: "Bruschetta",
      price: 14,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop",
      description: "Toasted bread topped with fresh tomatoes, basil, and garlic",
      ingredients: ["Bread", "Tomatoes", "Fresh basil", "Garlic", "Olive oil"],
      prepTime: "12 min",
      popular: false,
      rating: 4.5
    }
  ],
  mains: [
    {
      id: 5,
      name: "Grilled Ribeye Steak",
      price: 32,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
      description: "Premium ribeye steak grilled to perfection with garlic butter and seasonal vegetables",
      ingredients: ["Ribeye steak", "Garlic butter", "Mixed vegetables", "Black pepper", "Sea salt"],
      prepTime: "25 min",
      popular: true,
      rating: 4.9
    },
    {
      id: 6,
      name: "Grilled Salmon",
      price: 28,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
      description: "Fresh Atlantic salmon with lemon herb seasoning and roasted potatoes",
      ingredients: ["Atlantic salmon", "Lemon", "Herbs", "Roasted potatoes", "Olive oil"],
      prepTime: "20 min",
      popular: true,
      rating: 4.8
    },
    {
      id: 7,
      name: "Chicken Parmesan",
      price: 24,
      image: "https://images.unsplash.com/photo-1532636415171-0692a1f6473d?w=400&h=300&fit=crop",
      description: "Breaded chicken breast topped with marinara sauce and melted mozzarella",
      ingredients: ["Chicken breast", "Breadcrumbs", "Marinara sauce", "Mozzarella", "Parmesan"],
      prepTime: "22 min",
      popular: false,
      rating: 4.6
    }
  ],
  pasta: [
    {
      id: 8,
      name: "Spaghetti Carbonara",
      price: 18,
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
      description: "Classic Italian pasta with eggs, cheese, pancetta, and black pepper",
      ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
      prepTime: "15 min",
      popular: true,
      rating: 4.7
    },
    {
      id: 9,
      name: "Margherita Pizza",
      price: 16,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
      description: "Traditional pizza with tomato sauce, fresh mozzarella, and basil",
      ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Basil", "Olive oil"],
      prepTime: "18 min",
      popular: true,
      rating: 4.8
    }
  ],
  drinks: [
    {
      id: 10,
      name: "Fresh Orange Juice",
      price: 6,
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop",
      description: "Freshly squeezed orange juice, no additives",
      ingredients: ["Fresh oranges"],
      prepTime: "5 min",
      popular: true,
      rating: 4.5
    },
    {
      id: 11,
      name: "Iced Coffee",
      price: 5,
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
      description: "Cold brew coffee served over ice with milk",
      ingredients: ["Coffee beans", "Ice", "Milk", "Sugar"],
      prepTime: "3 min",
      popular: false,
      rating: 4.4
    }
  ],
  desserts: [
    {
      id: 12,
      name: "Chocolate Lava Cake",
      price: 12,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
      description: "Warm chocolate cake with molten chocolate center and vanilla ice cream",
      ingredients: ["Dark chocolate", "Flour", "Butter", "Eggs", "Vanilla ice cream"],
      prepTime: "15 min",
      popular: true,
      rating: 4.9
    },
    {
      id: 13,
      name: "Tiramisu",
      price: 10,
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
      description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone",
      ingredients: ["Mascarpone", "Ladyfingers", "Coffee", "Cocoa powder", "Sugar"],
      prepTime: "10 min",
      popular: false,
      rating: 4.6
    }
  ],
  salads: [
    {
      id: 14,
      name: "Greek Salad",
      price: 14,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
      description: "Traditional Greek salad with feta cheese, olives, and olive oil dressing",
      ingredients: ["Tomatoes", "Cucumbers", "Feta cheese", "Olives", "Red onion"],
      prepTime: "8 min",
      popular: true,
      rating: 4.5
    }
  ]
};