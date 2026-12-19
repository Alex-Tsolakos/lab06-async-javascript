// Άσκηση 2 - Μέρος Α: fetch() με then()

// limit=5  -> μόνο τα 5 πρώτα προϊόντα
// select=... -> μόνο τα πεδία id, title, category, stock
const url = "https://dummyjson.com/products?limit=5&select=id,title,category,stock";

fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error("HTTP σφάλμα: " + response.status);
    }
    return response.json();
  })
  .then(data => {
    // Το API επιστρέφει αντικείμενο {products, total, skip, limit}
    console.log(data.products);
  })
  .catch(error => {
    console.error("Αποτυχία κλήσης:", error);
  });
