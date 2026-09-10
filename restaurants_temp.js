const restaurants = [
  {
    id: 1,
    name: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=90",
    cuisine: "Italian, Pizza, Pasta",
    rating: 4.5,
    deliveryTime: "25-30 min",
    deliveryFee: 30,
    minOrder: 149,
    featured: true,
    address: "MG Road, Delhi",
    menu: [
      { id: 101, name: "Margherita Pizza", price: 199, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1400&q=90", description: "Classic cheese pizza with fresh basil and tomato sauce", category: "Pizza", veg: true, bestseller: true },
      { id: 102, name: "Farmhouse Pizza", price: 299, image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1400&q=90", description: "Loaded with capsicum, onion, tomato and olives", category: "Pizza", veg: true, bestseller: true },
      { id: 103, name: "Pepperoni Pizza", price: 349, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1400&q=90", description: "Spicy pepperoni with rich mozzarella", category: "Pizza", veg: false, bestseller: true },
      { id: 104, name: "Paneer Tikka Pizza", price: 329, image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1400&q=90", description: "Indian style paneer tikka topping pizza", category: "Pizza", veg: true, bestseller: false },
      { id: 105, name: "Veggie Supreme", price: 279, image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&w=1400&q=90", description: "Loaded with fresh farm vegetables", category: "Pizza", veg: true, bestseller: false },
      { id: 106, name: "Cheese Burst Pizza", price: 359, image: "https://images.unsplash.com/photo-1548365328-9f547fb0953b?auto=format&fit=crop&w=1400&q=90", description: "Extra cheese stuffed crust pizza", category: "Pizza", veg: true, bestseller: true },

      { id: 107, name: "Garlic Bread", price: 129, image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=1400&q=90", description: "Crispy garlic bread with herbs", category: "Sides", veg: true, bestseller: false },
      { id: 108, name: "Cheesy Garlic Bread", price: 159, image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=1400&q=90", description: "Garlic bread topped with melted cheese", category: "Sides", veg: true, bestseller: true },
      { id: 109, name: "Pasta Alfredo", price: 249, image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=1400&q=90", description: "Creamy white sauce pasta", category: "Pasta", veg: true, bestseller: true },
      { id: 110, name: "Red Sauce Pasta", price: 229, image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=1400&q=90", description: "Tangy red sauce pasta with veggies", category: "Pasta", veg: true, bestseller: false },
      { id: 111, name: "Cold Coffee", price: 99, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1400&q=90", description: "Chilled coffee with ice cream", category: "Beverages", veg: true, bestseller: false },
      { id: 112, name: "Chocolate Lava Cake", price: 119, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1400&q=90", description: "Warm chocolate cake with molten center", category: "Desserts", veg: true, bestseller: true }
    ]
  },

  {
    id: 2,
    name: "Burger King Express",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=90",
    cuisine: "Burgers, American, Fast Food",
    rating: 4.2,
    deliveryTime: "20-25 min",
    deliveryFee: 25,
    minOrder: 99,
    featured: true,
    address: "Connaught Place, Delhi",
    menu: [
      { id: 201, name: "Classic Veg Burger", price: 129, image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=1400&q=90", description: "Crispy veg patty with lettuce and mayo", category: "Burgers", veg: true, bestseller: true },
      { id: 202, name: "Chicken Zinger", price: 199, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=90", description: "Crispy chicken burger with spicy sauce", category: "Burgers", veg: false, bestseller: true },
      { id: 203, name: "Cheese Burger", price: 179, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=90", description: "Cheesy burger with onion rings", category: "Burgers", veg: true, bestseller: true },
      { id: 204, name: "Double Patty Burger", price: 249, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1400&q=90", description: "Double patty loaded burger", category: "Burgers", veg: false, bestseller: true },
      { id: 205, name: "Paneer Burger", price: 159, image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=1400&q=90", description: "Paneer patty burger with spicy sauce", category: "Burgers", veg: true, bestseller: false },
      { id: 206, name: "Smoky BBQ Burger", price: 219, image: "https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=1400&q=90", description: "BBQ sauce burger with crispy onions", category: "Burgers", veg: false, bestseller: false },

      { id: 207, name: "French Fries", price: 99, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=1400&q=90", description: "Golden crispy fries", category: "Sides", veg: true, bestseller: true },
      { id: 208, name: "Peri Peri Fries", price: 119, image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1400&q=90", description: "Fries sprinkled with peri peri seasoning", category: "Sides", veg: true, bestseller: false },
      { id: 209, name: "Chicken Wings", price: 249, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=1400&q=90", description: "Spicy fried chicken wings", category: "Sides", veg: false, bestseller: false },
      { id: 210, name: "Veg Nuggets", price: 139, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1400&q=90", description: "Crunchy veg nuggets", category: "Sides", veg: true, bestseller: false },
      { id: 211, name: "Chocolate Shake", price: 129, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1400&q=90", description: "Thick chocolate milkshake", category: "Beverages", veg: true, bestseller: false },
      { id: 212, name: "Cold Drink", price: 59, image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=1400&q=90", description: "Chilled fizzy beverage", category: "Beverages", veg: true, bestseller: false }
    ]
  },

  {
    id: 3,
    name: "Desi Dhaba",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=90",
    cuisine: "North Indian, Mughlai, Thali",
    rating: 4.7,
    deliveryTime: "30-40 min",
    deliveryFee: 20,
    minOrder: 199,
    featured: true,
    address: "Chandni Chowk, Delhi",
    menu: [
      { id: 301, name: "Butter Chicken", price: 299, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1400&q=90", description: "Creamy tomato based chicken curry", category: "Main Course", veg: false, bestseller: true },
      { id: 302, name: "Paneer Butter Masala", price: 249, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1400&q=90", description: "Rich and creamy paneer curry", category: "Main Course", veg: true, bestseller: true },
      { id: 303, name: "Dal Makhani", price: 199, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1400&q=90", description: "Slow cooked black dal", category: "Main Course", veg: true, bestseller: true },
      { id: 304, name: "Kadhai Paneer", price: 239, image: "https://images.unsplash.com/photo-1701579231349-d7459c6ce94d?auto=format&fit=crop&w=1400&q=90", description: "Spicy paneer curry with capsicum", category: "Main Course", veg: true, bestseller: false },
      { id: 305, name: "Shahi Paneer", price: 259, image: "https://images.unsplash.com/photo-1666001107584-2761733d6c10?auto=format&fit=crop&w=1400&q=90", description: "Rich cashew gravy paneer", category: "Main Course", veg: true, bestseller: false },
      { id: 306, name: "Chicken Curry", price: 269, image: "https://images.unsplash.com/photo-1596797038530-2c107aa7d7d4?auto=format&fit=crop&w=1400&q=90", description: "Traditional spicy chicken curry", category: "Main Course", veg: false, bestseller: false },

      { id: 307, name: "Butter Naan", price: 49, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1400&q=90", description: "Soft naan with butter", category: "Breads", veg: true, bestseller: true },
      { id: 308, name: "Tandoori Roti", price: 25, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=1400&q=90", description: "Fresh tandoor roti", category: "Breads", veg: true, bestseller: false },
      { id: 309, name: "Jeera Rice", price: 139, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1400&q=90", description: "Fragrant jeera rice", category: "Rice", veg: true, bestseller: false },
      { id: 310, name: "Chicken Biryani", price: 279, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1400&q=90", description: "Aromatic chicken biryani", category: "Rice", veg: false, bestseller: true },
      { id: 311, name: "Gulab Jamun", price: 79, image: "https://images.unsplash.com/photo-1605197161470-5f5b7f4dd6d6?auto=format&fit=crop&w=1400&q=90", description: "Soft gulab jamun (2 pcs)", category: "Desserts", veg: true, bestseller: true },
      { id: 312, name: "Lassi", price: 89, image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=1400&q=90", description: "Refreshing sweet lassi", category: "Beverages", veg: true, bestseller: false }
    ]
  },

  {
    id: 4,
    name: "Chinese Dragon",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1600&q=90",
    cuisine: "Chinese, Asian, Noodles",
    rating: 4.0,
    deliveryTime: "25-35 min",
    deliveryFee: 35,
    minOrder: 149,
    featured: false,
    address: "Karol Bagh, Delhi",
    menu: [
      { id: 401, name: "Veg Hakka Noodles", price: 179, image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=1400&q=90", description: "Stir fried noodles with vegetables", category: "Noodles", veg: true, bestseller: true },
      { id: 402, name: "Chicken Hakka Noodles", price: 219, image: "https://images.unsplash.com/photo-1617622141573-1f2c291f3e5a?auto=format&fit=crop&w=1400&q=90", description: "Chicken noodles tossed in wok", category: "Noodles", veg: false, bestseller: true },
      { id: 403, name: "Veg Fried Rice", price: 169, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1400&q=90", description: "Wok tossed rice with veggies", category: "Rice", veg: true, bestseller: false },
      { id: 404, name: "Chicken Fried Rice", price: 199, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1400&q=90", description: "Rice tossed with chicken and sauces", category: "Rice", veg: false, bestseller: true },
      { id: 405, name: "Spring Rolls", price: 149, image: "https://images.unsplash.com/photo-1606525437817-0bed89e70383?auto=format&fit=crop&w=1400&q=90", description: "Crispy veg spring rolls", category: "Starters", veg: true, bestseller: true },
      { id: 406, name: "Chilli Paneer", price: 219, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1400&q=90", description: "Paneer tossed in chilli sauce", category: "Starters", veg: true, bestseller: true },

      { id: 407, name: "Chicken Manchurian", price: 249, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1400&q=90", description: "Indo-Chinese style chicken balls", category: "Starters", veg: false, bestseller: true },
      { id: 408, name: "Veg Manchurian", price: 199, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1400&q=90", description: "Veg balls in manchurian sauce", category: "Starters", veg: true, bestseller: false },
      { id: 409, name: "Honey Chilli Potato", price: 159, image: "https://images.unsplash.com/photo-1639744092507-8f7e6a2dff7f?auto=format&fit=crop&w=1400&q=90", description: "Crispy potato in honey chilli sauce", category: "Starters", veg: true, bestseller: false },
      { id: 410, name: "Schezwan Noodles", price: 209, image: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?auto=format&fit=crop&w=1400&q=90", description: "Spicy schezwan noodles", category: "Noodles", veg: true, bestseller: false },
      { id: 411, name: "Momos", price: 139, image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1400&q=90", description: "Steamed veg momos", category: "Starters", veg: true, bestseller: true },
      { id: 412, name: "Lemon Ice Tea", price: 79, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=1400&q=90", description: "Refreshing iced tea", category: "Beverages", veg: true, bestseller: false }
    ]
  },

  {
    id: 5,
    name: "South Spice",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1600&q=90",
    cuisine: "South Indian, Dosa, Idli",
    rating: 4.6,
    deliveryTime: "20-30 min",
    deliveryFee: 15,
    minOrder: 99,
    featured: true,
    address: "Lajpat Nagar, Delhi",
    menu: [
      { id: 501, name: "Masala Dosa", price: 129, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1400&q=90", description: "Crispy dosa filled with masala", category: "Dosa", veg: true, bestseller: true },
      { id: 502, name: "Plain Dosa", price: 99, image: "https://images.unsplash.com/photo-1666001107584-2761733d6c10?auto=format&fit=crop&w=1400&q=90", description: "Classic crispy plain dosa", category: "Dosa", veg: true, bestseller: false },
      { id: 503, name: "Mysore Masala Dosa", price: 149, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1400&q=90", description: "Spicy mysore style dosa", category: "Dosa", veg: true, bestseller: true },
      { id: 504, name: "Idli Sambhar", price: 99, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1400&q=90", description: "Soft idlis with sambhar", category: "Idli", veg: true, bestseller: true },
      { id: 505, name: "Medu Vada", price: 79, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1400&q=90", description: "Crispy medu vada", category: "Snacks", veg: true, bestseller: false },
      { id: 506, name: "Uttapam", price: 139, image: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=1400&q=90", description: "Soft uttapam with toppings", category: "Dosa", veg: true, bestseller: false },

      { id: 507, name: "Rava Dosa", price: 149, image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=1400&q=90", description: "Thin crispy rava dosa", category: "Dosa", veg: true, bestseller: false },
      { id: 508, name: "Onion Dosa", price: 129, image: "https://images.unsplash.com/photo-1697534095523-4e4e2fcef5d7?auto=format&fit=crop&w=1400&q=90", description: "Dosa topped with onions", category: "Dosa", veg: true, bestseller: false },
      { id: 509, name: "Curd Rice", price: 119, image: "https://images.unsplash.com/photo-1704011982826-9f2f4042afe7?auto=format&fit=crop&w=1400&q=90", description: "Cool and comforting curd rice", category: "Rice", veg: true, bestseller: false },
      { id: 510, name: "Lemon Rice", price: 129, image: "https://images.unsplash.com/photo-1701579231349-d7459c6ce94d?auto=format&fit=crop&w=1400&q=90", description: "Tangy lemon flavored rice", category: "Rice", veg: true, bestseller: false },
      { id: 511, name: "Filter Coffee", price: 59, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1400&q=90", description: "Authentic south filter coffee", category: "Beverages", veg: true, bestseller: true },
      { id: 512, name: "Sweet Pongal", price: 99, image: "https://images.unsplash.com/photo-1630409351217-bc4fa6422075?auto=format&fit=crop&w=1400&q=90", description: "Traditional sweet pongal", category: "Desserts", veg: true, bestseller: false }
    ]
  },

  {
    id: 6,
    name: "Rolls & Wraps",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1600&q=90",
    cuisine: "Rolls, Wraps, Street Food",
    rating: 4.3,
    deliveryTime: "15-20 min",
    deliveryFee: 20,
    minOrder: 99,
    featured: false,
    address: "Rajouri Garden, Delhi",
    menu: [
      { id: 601, name: "Paneer Tikka Roll", price: 149, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1400&q=90", description: "Grilled paneer in roomali roti", category: "Rolls", veg: true, bestseller: true },
      { id: 602, name: "Chicken Seekh Roll", price: 179, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=90", description: "Seekh kebab roll with sauces", category: "Rolls", veg: false, bestseller: true },
      { id: 603, name: "Egg Roll", price: 99, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=1400&q=90", description: "Classic Kolkata style egg roll", category: "Rolls", veg: false, bestseller: false },
      { id: 604, name: "Aloo Tikki Roll", price: 89, image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1400&q=90", description: "Aloo tikki roll with chutney", category: "Rolls", veg: true, bestseller: false },
      { id: 605, name: "Paneer Mayo Wrap", price: 159, image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=1400&q=90", description: "Creamy paneer wrap", category: "Wraps", veg: true, bestseller: true },
      { id: 606, name: "Chicken Cheese Wrap", price: 199, image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=1400&q=90", description: "Chicken wrap with cheese", category: "Wraps", veg: false, bestseller: true },

      { id: 607, name: "Veg Chowmein Roll", price: 129, image: "https://images.unsplash.com/photo-1611270634834-f34f13c5e3b0?auto=format&fit=crop&w=1400&q=90", description: "Noodles stuffed in a roll", category: "Rolls", veg: true, bestseller: false },
      { id: 608, name: "Double Egg Roll", price: 129, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=1400&q=90", description: "Roll loaded with double egg", category: "Rolls", veg: false, bestseller: false },
      { id: 609, name: "Soya Chaap Roll", price: 149, image: "https://images.unsplash.com/photo-1631515242808-497c3fbd3978?auto=format&fit=crop&w=1400&q=90", description: "Spicy chaap roll", category: "Rolls", veg: true, bestseller: false },
      { id: 610, name: "Momos", price: 119, image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=1400&q=90", description: "Steamed veg momos", category: "Snacks", veg: true, bestseller: true },
      { id: 611, name: "Cold Coffee", price: 89, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1400&q=90", description: "Refreshing cold coffee", category: "Beverages", veg: true, bestseller: false },
      { id: 612, name: "Brownie", price: 99, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1400&q=90", description: "Chocolate brownie", category: "Desserts", veg: true, bestseller: false }
    ]
  }
];

const categories = [
  { id: 1, name: "Pizza", emoji: "🍕" },
  { id: 2, name: "Burger", emoji: "🍔" },
  { id: 3, name: "Biryani", emoji: "🍚" },
  { id: 4, name: "Chinese", emoji: "🍜" },
  { id: 5, name: "South Indian", emoji: "🥘" },
  { id: 6, name: "Rolls", emoji: "🌯" },
  { id: 7, name: "Desserts", emoji: "🍰" },
  { id: 8, name: "Drinks", emoji: "🥤" }
];

const offers = [
  { id: 1, code: "QUICK50", discount: "50% OFF", description: "Up to ₹100 on first order", minOrder: 199 },
  { id: 2, code: "FREEDEL", discount: "FREE DELIVERY", description: "On orders above ₹299", minOrder: 299 },
  { id: 3, code: "SAVE30", discount: "30% OFF", description: "Up to ₹75 on all orders", minOrder: 149 }
];

export { restaurants, categories, offers };
module.exports = restaurants;