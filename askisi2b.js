// Άσκηση 2 - Μέρος Β: το ίδιο με async/await

const url = "https://dummyjson.com/products?limit=5&select=id,title,category,stock";

async function getProducts() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("HTTP σφάλμα: " + response.status);
    }
    const data = await response.json();
    console.log(data.products);
  } catch (error) {
    console.error("Αποτυχία κλήσης:", error);
  }
}

getProducts();
