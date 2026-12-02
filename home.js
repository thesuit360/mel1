document.addEventListener("DOMContentLoaded", () => {

  document.getElementById("featured-grid").innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  const styles = ["#f3e9df", "#e4edf1", "#f7e9e9", "#e8eee5", "#eee9f3"];

  document.getElementById("category-grid").innerHTML = CATEGORIES.map((cat, i) => {

    const item = PRODUCTS.find(p => p.category === cat);
    
    return `<a class="department-tile" href="shop.html?category=${encodeURIComponent(cat)}" style="--tile:${styles[i % styles.length]}"><span class="tile-image">${productMedia(item)}</span><span class="tile-meta"><b>${cat}</b><small>${PRODUCTS.filter(p => p.category === cat).length} picks <i>↗</i></small></span></a>`;
  }).join("");
});
