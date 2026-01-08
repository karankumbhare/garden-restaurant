// Mock data for restaurant website

export const restaurantInfo = {
  name: "The Garden Kitchen",
  tagline: "Fresh, Seasonal, Delicious",
  description: "A casual dining experience where farm-fresh ingredients meet culinary creativity. We believe in honest food, made with love, served in a warm and welcoming atmosphere.",
  phone: "(555) 123-4567",
  email: "hello@gardenkitchen.com",
  address: "123 Green Street, Downtown District, City, State 12345",
  hours: [
    { day: "Monday - Thursday", time: "11:00 AM - 10:00 PM" },
    { day: "Friday - Saturday", time: "11:00 AM - 11:00 PM" },
    { day: "Sunday", time: "10:00 AM - 9:00 PM" }
  ]
};

export const menuCategories = [
  {
    id: 1,
    name: "Appetizers",
    items: [
      { id: 1, name: "Crispy Calamari", description: "Tender calamari rings, lightly breaded and fried, served with tangy marinara", price: 12.99 },
      { id: 2, name: "Bruschetta Trio", description: "Three varieties of artisan bread topped with fresh tomatoes, herbs, and garlic", price: 10.99 },
      { id: 3, name: "Garden Fresh Salad", description: "Mixed greens, cherry tomatoes, cucumbers, and house vinaigrette", price: 9.99 },
      { id: 4, name: "Stuffed Mushrooms", description: "Portobello caps filled with herb cream cheese and parmesan", price: 11.99 }
    ]
  },
  {
    id: 2,
    name: "Main Courses",
    items: [
      { id: 5, name: "Grilled Salmon", description: "Atlantic salmon fillet with lemon butter sauce, seasonal vegetables, and wild rice", price: 24.99 },
      { id: 6, name: "Herb-Roasted Chicken", description: "Free-range chicken breast with rosemary potatoes and green beans", price: 19.99 },
      { id: 7, name: "Pasta Primavera", description: "Fresh seasonal vegetables tossed with linguine in garlic olive oil", price: 16.99 },
      { id: 8, name: "Beef Tenderloin", description: "8oz tenderloin with red wine reduction, mashed potatoes, and asparagus", price: 32.99 },
      { id: 9, name: "Vegetable Stir-Fry", description: "Colorful vegetables in ginger-soy sauce over jasmine rice", price: 15.99 },
      { id: 10, name: "Seafood Risotto", description: "Creamy arborio rice with shrimp, scallops, and mussels", price: 26.99 }
    ]
  },
  {
    id: 3,
    name: "Desserts",
    items: [
      { id: 11, name: "Chocolate Lava Cake", description: "Warm chocolate cake with molten center, vanilla ice cream", price: 8.99 },
      { id: 12, name: "Lemon Tart", description: "Tangy lemon custard in a buttery crust with fresh berries", price: 7.99 },
      { id: 13, name: "Tiramisu", description: "Classic Italian dessert with espresso-soaked ladyfingers", price: 8.99 },
      { id: 14, name: "Seasonal Fruit Plate", description: "Fresh seasonal fruits with honey yogurt drizzle", price: 6.99 }
    ]
  },
  {
    id: 4,
    name: "Beverages",
    items: [
      { id: 15, name: "Fresh Juices", description: "Orange, Apple, Grapefruit, or Cranberry", price: 4.99 },
      { id: 16, name: "Specialty Coffee", description: "Espresso, Cappuccino, Latte, or Americano", price: 3.99 },
      { id: 17, name: "Iced Tea", description: "House-brewed, sweetened or unsweetened", price: 2.99 },
      { id: 18, name: "Soft Drinks", description: "Coke, Sprite, Fanta, or Sparkling Water", price: 2.99 }
    ]
  }
];

export const chefSpecials = [
  {
    id: 1,
    name: "Mediterranean Delight",
    description: "Pan-seared sea bass with olives, capers, and sun-dried tomatoes over creamy polenta",
    price: 28.99,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Garden Harvest Bowl",
    description: "Quinoa bowl with roasted vegetables, avocado, and tahini dressing",
    price: 17.99,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Signature Burger",
    description: "Grass-fed beef patty with caramelized onions, aged cheddar, and truffle aioli",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    comment: "Absolutely loved the atmosphere and the food was incredible! The herb-roasted chicken was perfectly cooked and seasoned. Will definitely be coming back!",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    comment: "Best casual dining experience in the city. The Garden Harvest Bowl is a must-try for vegetarians. Fresh ingredients and wonderful presentation.",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    rating: 5,
    comment: "Great place for family dinners! The staff is friendly, the portions are generous, and everything tastes homemade. The chocolate lava cake is divine!",
    date: "3 weeks ago"
  },
  {
    id: 4,
    name: "David Thompson",
    rating: 4,
    comment: "Wonderful spot with a cozy ambiance. The seafood risotto was excellent. Only minor wait time on busy nights, but totally worth it!",
    date: "1 week ago"
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&h=400&fit=crop"
];

export const specialOffers = [
  {
    id: 1,
    title: "Weekend Brunch Special",
    description: "Join us every Sunday for our unlimited brunch buffet featuring fresh pastries, eggs, and more!",
    discount: "20% OFF",
    validUntil: "Every Sunday"
  },
  {
    id: 2,
    title: "Happy Hour",
    description: "Enjoy discounted appetizers and beverages Monday through Friday",
    discount: "Buy 1 Get 1",
    validUntil: "4PM - 6PM Weekdays"
  },
  {
    id: 3,
    title: "Family Night",
    description: "Kids eat free with every adult entree purchase on Tuesdays",
    discount: "Kids Free",
    validUntil: "Every Tuesday"
  }
];

// Mock functions for form submissions
export const mockReservation = (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock reservation created:', data);
      resolve({ success: true, id: Math.random().toString(36).substr(2, 9) });
    }, 1000);
  });
};

export const mockContactSubmission = (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock contact form submitted:', data);
      resolve({ success: true, id: Math.random().toString(36).substr(2, 9) });
    }, 1000);
  });
};