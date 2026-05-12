const foods = {
  happy: [
    { name: "Ayam Geprek",         emoji: "🍗",  category: "Pedas" },
    { name: "Burger Premium",      emoji: "🍔",  category: "Fast Food" },
    { name: "Seblak Spesial",      emoji: "🌶️", category: "Pedas" },
    { name: "Mie Gacoan",          emoji: "🍜",  category: "Mie" },
    { name: "Pizza Meat Lovers",   emoji: "🍕",  category: "Fast Food" },
    { name: "Sushi Moriawase",     emoji: "🍣",  category: "Japanese" },
    { name: "Tacos Al Pastor",     emoji: "🌮",  category: "Mexican" },
    { name: "Dim Sum Platter",     emoji: "🥟",  category: "Chinese" },
    { name: "Korean Fried Chicken",emoji: "🍗",  category: "Korean" },
    { name: "Pasta Carbonara",     emoji: "🍝",  category: "Italian" },
    { name: "Nasi Goreng Gila",    emoji: "🍛",  category: "Indonesian" },
    { name: "BBQ Ribs",            emoji: "🍖",  category: "Western" },
    { name: "Fish and Chips",      emoji: "🐟",  category: "Western" },
    { name: "Ramen Tonkotsu",      emoji: "🍜",  category: "Japanese" },
    { name: "Satay Platter",       emoji: "🍢",  category: "Indonesian" },
    { name: "Martabak Manis",      emoji: "🥞",  category: "Dessert" },
    { name: "Hotdog Jumbo",        emoji: "🌭",  category: "Fast Food" },
    { name: "Nachos Supreme",      emoji: "🥗",  category: "Snack" },
    { name: "Shabu-Shabu",         emoji: "🍲",  category: "Japanese" },
    { name: "Steak Frites",        emoji: "🥩",  category: "French" },
    { name: "Lobster Roll",        emoji: "🦞",  category: "Seafood" },
    { name: "Peking Duck",         emoji: "🦆",  category: "Chinese" },
    { name: "Tiramisu Cake",       emoji: "🍰",  category: "Dessert" },
    { name: "K-BBQ Grill",         emoji: "🥩",  category: "Korean" },
    { name: "Gelato Tower",        emoji: "🍦",  category: "Dessert" }
  ],
  sad: [
    { name: "Gelato Cokelat",      emoji: "🍨",  category: "Dessert" },
    { name: "Brown Sugar Boba",    emoji: "🧋",  category: "Minuman" },
    { name: "Fudgy Brownies",      emoji: "🍫",  category: "Dessert" },
    { name: "Donat Glazed",        emoji: "🍩",  category: "Dessert" },
    { name: "Creamy Latte",        emoji: "☕",  category: "Minuman" },
    { name: "Mac and Cheese",      emoji: "🧀",  category: "Pasta" },
    { name: "Bubur Ayam",          emoji: "🥣",  category: "Indonesian" },
    { name: "Soto Ayam",           emoji: "🍲",  category: "Kuah" },
    { name: "Sop Buntut",          emoji: "🥣",  category: "Kuah" },
    { name: "Pancake Blueberry",   emoji: "🥞",  category: "Breakfast" },
    { name: "Muffin Cokelat",      emoji: "🧁",  category: "Bakery" },
    { name: "Cheesecake",          emoji: "🍰",  category: "Dessert" },
    { name: "Hot Chocolate",       emoji: "☕",  category: "Minuman" },
    { name: "Banana Bread",        emoji: "🍞",  category: "Bakery" },
    { name: "Pudding Karamel",     emoji: "🍮",  category: "Dessert" },
    { name: "Soup Tomat",          emoji: "🥣",  category: "Soup" },
    { name: "Mashed Potato",       emoji: "🥔",  category: "Side" },
    { name: "Waffle Ice Cream",    emoji: "🧇",  category: "Dessert" },
    { name: "Apple Pie",           emoji: "🥧",  category: "Bakery" },
    { name: "Tiramisu",            emoji: "🍰",  category: "Dessert" },
    { name: "Warm Chicken Soup",   emoji: "🍲",  category: "Comfort" },
    { name: "Baked Potato",        emoji: "🥔",  category: "Side" },
    { name: "Hot Tea with Honey",  emoji: "🍵",  category: "Minuman" }
  ],
  lazy: [
    { name: "Indomie Goreng Plus", emoji: "🍜",  category: "Mie" },
    { name: "Nasi Telur Pontianak",emoji: "🍳",  category: "Makanan Berat" },
    { name: "Bakso Urat",          emoji: "🍲",  category: "Kuah" },
    { name: "Roti Bakar Keju",     emoji: "🍞",  category: "Snack" },
    { name: "Mie Ayam Bakso",      emoji: "🍜",  category: "Mie" },
    { name: "Kebab Turki",         emoji: "🌯",  category: "Fast Food" },
    { name: "Fried Rice",          emoji: "🍛",  category: "Indonesian" },
    { name: "Sandwich Tuna",       emoji: "🥪",  category: "Western" },
    { name: "Nuggets & Fries",     emoji: "🍟",  category: "Fast Food" },
    { name: "Gado-Gado",           emoji: "🥗",  category: "Indonesian" },
    { name: "Pempek Palembang",    emoji: "🐟",  category: "Snack" },
    { name: "Batagor",             emoji: "🥟",  category: "Snack" },
    { name: "Siomay",              emoji: "🥟",  category: "Snack" },
    { name: "Kwetiau Goreng",      emoji: "🍜",  category: "Mie" },
    { name: "Onigiri",             emoji: "🍙",  category: "Japanese" },
    { name: "Bubur Kacang Hijau",  emoji: "🥣",  category: "Traditional" },
    { name: "Cilok Kuah",          emoji: "🍢",  category: "Snack" },
    { name: "Telur Gulung",        emoji: "🥚",  category: "Snack" },
    { name: "Pisang Goreng",       emoji: "🍌",  category: "Snack" },
    { name: "Bihun Goreng",        emoji: "🍜",  category: "Mie" },
    { name: "Popcorn",             emoji: "🍿",  category: "Snack" },
    { name: "Cereal & Milk",       emoji: "🥣",  category: "Simple" }
  ],
  hungry: [
    { name: "Nasi Padang Rendang", emoji: "🍛",  category: "Makanan Berat" },
    { name: "Sirloin Steak",       emoji: "🥩",  category: "Western" },
    { name: "Pizza Jumbo",         emoji: "🍕",  category: "Fast Food" },
    { name: "Geprek Level Max",    emoji: "🔥",  category: "Pedas" },
    { name: "Sate Kambing",        emoji: "🍢",  category: "Makanan Berat" },
    { name: "Nasi Kebuli",         emoji: "🍛",  category: "Middle East" },
    { name: "Double Cheese Burger",emoji: "🍔",  category: "Fast Food" },
    { name: "Bebek Goreng Madura", emoji: "🦆",  category: "Indonesian" },
    { name: "Nasi Campur Bali",    emoji: "🍛",  category: "Indonesian" },
    { name: "Lasagna",             emoji: "🍝",  category: "Italian" },
    { name: "Burrito Grande",      emoji: "🌯",  category: "Mexican" },
    { name: "Iga Penyet",          emoji: "🍖",  category: "Indonesian" },
    { name: "Nasi Uduk Komplit",   emoji: "🍛",  category: "Indonesian" },
    { name: "Grilled Chicken",     emoji: "🍗",  category: "Western" },
    { name: "Seafood Platter",     emoji: "🦐",  category: "Seafood" },
    { name: "Nasi Liwet",          emoji: "🍛",  category: "Indonesian" },
    { name: "Beef Teriyaki",       emoji: "🍱",  category: "Japanese" },
    { name: "Curry Rice",          emoji: "🍛",  category: "Asian" },
    { name: "Lamb Chop",           emoji: "🥩",  category: "Western" },
    { name: "Nasi Biryani",        emoji: "🍛",  category: "Indian" },
    { name: "All You Can Eat",     emoji: "🥓",  category: "Buffet" },
    { name: "Soto Betawi",         emoji: "🍲",  category: "Indonesian" }
  ]
};

let currentMood = '';

function getMoodFood(mood, btn) {
  currentMood = mood;

  // Reset active state for all mood cards
  document.querySelectorAll('.mood-card').forEach(b => b.classList.remove('active'));
  
  // Add active state to the clicked card (if called from a card click)
  if (btn) btn.classList.add('active');

  // Pick random food
  const list = foods[mood];
  const food = list[Math.floor(Math.random() * list.length)];

  // Render result with new structure
  const resultEl = document.getElementById('result');
  
  // Clear previous content to trigger re-animation
  resultEl.innerHTML = '';
  
  // Short delay to ensure animation triggers
  setTimeout(() => {
    resultEl.innerHTML = `
      <div class="food-card-large glass">
        <div class="food-icon-wrap">
          <div class="food-icon-bg"></div>
          <div class="food-icon">${food.emoji}</div>
        </div>
        <div class="food-tag">${food.category}</div>
        <h2 class="food-title text-gradient">${food.name}</h2>
        <p class="food-description">Ini adalah pilihan terbaik untuk menemani perasaanmu saat ini. Selamat menikmati!</p>
        <button class="btn-reroll" onclick="getMoodFood('${mood}')">Cari Menu Lain ✨</button>
      </div>
    `;

    // Smooth scroll into view with slight delay to ensure content is rendered
    setTimeout(() => {
      resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }, 50);
}