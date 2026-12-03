const categoryFilter = document.getElementById("category-filter");
const bandFilter = document.getElementById("band-filter");
const priceFilter = document.getElementById("price-filter");

const resetFilters = document.getElementById("reset-filters");
const products = document.querySelectorAll(".product-card");

const resultsCount = document.getElementById("results-count");
const emptyResults = document.getElementById("empty-results");

function filterProducts() {
  const category = categoryFilter.value;
  const band = bandFilter.value;
  const price = priceFilter.value;

  let count = 0;

  products.forEach((product) => {
    const productCategory = product.dataset.category;
    const productBand = product.dataset.band;
    const productPrice = Number(product.dataset.price);

    // Provjera kategorije
    const matchesCategory = category === "all" || category === productCategory;

    // Provjera izvođača
    const matchesBand = band === "all" || band === productBand;

    // Provjera cijene
    let matchesPrice = true;

    if (price === "under10") {
      matchesPrice = productPrice < 10;
    } else if (price === "10to20") {
      matchesPrice = productPrice >= 10 && productPrice <= 20;
    } else if (price === "over20") {
      matchesPrice = productPrice > 20;
    }

    // Proizvod mora zadovoljiti sve filtere
    const isVisible = matchesCategory && matchesBand && matchesPrice;

    product.hidden = !isVisible;

    if (isVisible) {
      count++;
    }
  });

  resultsCount.textContent = `Broj rezultata: ${count}`;

  emptyResults.hidden = count !== 0;
}

// Pokretanje filtriranja
categoryFilter.addEventListener("change", filterProducts);
bandFilter.addEventListener("change", filterProducts);
priceFilter.addEventListener("change", filterProducts);

// Poništavanje filtera
resetFilters.addEventListener("click", function () {
  categoryFilter.value = "all";
  bandFilter.value = "all";
  priceFilter.value = "all";

  filterProducts();
});

filterProducts();
