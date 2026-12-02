// Demonstration catalogue. The products and prices are illustrative, not live Melcom offers.
const PRODUCTS = [
  { id: 1, name: "Family Rice Cooker", category: "Home & Kitchen", price: 399, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=700&q=80", featured: true, description: "A handy countertop essential for family meals." },

  { id: 2, name: "Everyday Blender", category: "Home & Kitchen", price: 529, image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=700&q=80", featured: true, description: "Blend smoothies, sauces and kitchen favourites." },

  { id: 3, name: "Soft Cotton Bedding Set", category: "Home & Kitchen", price: 649, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=80", featured: true, description: "A fresh, comfortable update for the bedroom." },

  { id: 4, name: "Modern Table Lamp", category: "Home & Kitchen", price: 289, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80", featured: false, description: "Warm lighting for a calm evening at home." },

  { id: 5, name: "Wireless Headphones", category: "Electronics", price: 459, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80", featured: true, description: "A comfortable everyday audio companion." },

  { id: 6, name: "Bluetooth Speaker", category: "Electronics", price: 379, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80", featured: false, description: "Bring your favourite playlists into the room." },

  { id: 7, name: "Smart Watch", category: "Electronics", price: 699, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80", featured: false, description: "A polished accessory for everyday routines." },

  { id: 8, name: "Classic Leather Sneakers", category: "Fashion", price: 349, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80", featured: true, description: "Easy-to-wear style for days on the move." },

  { id: 9, name: "Canvas Shopper Bag", category: "Fashion", price: 129, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80", featured: false, description: "A roomy carry-all for errands and weekends." },

  { id: 10, name: "Everyday Skincare Set", category: "Beauty & Care", price: 219, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80", featured: false, description: "Simple self-care essentials for your routine." },

  { id: 11, name: "Fresh Home Cleaning Kit", category: "Home & Kitchen", price: 95, image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=700&q=80", featured: false, description: "Useful household picks for a sparkling home." },
  
  { id: 12, name: "Kids Building Blocks", category: "Toys & Kids", price: 189, image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=80", featured: false, description: "Colourful creative play for little builders." }
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) { return "GH₵" + Number(n).toFixed(2); }

function productMedia(p) { return `<img src="${p.image}" alt="${p.name}" loading="lazy">`; }

function productCard(p) {
  return `<article class="product-card"><div class="product-media">${p.featured ? '<span class="product-tag">POPULAR</span>' : ''}${productMedia(p)}<button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button></div><div class="product-info"><p class="product-category">${p.category}</p><h3>${p.name}</h3><p class="product-desc">${p.description}</p><div class="product-bottom"><strong>${formatPrice(p.price)}</strong><button class="add-link" data-add="${p.id}">Add to cart <span>+</span></button></div></div></article>`;
}
