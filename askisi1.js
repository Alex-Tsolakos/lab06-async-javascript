// Άσκηση 1 - JSON

// 1. JSON συμβολοσειρά (string) για την ταινία.
//    Τύποι: title/director -> string, releaseYear/rating -> number, cast -> array από strings.

const film_json = '{"title":"Inception","director":"Christopher Nolan","releaseYear":2010,"rating":8.8,"cast":["Leonardo DiCaprio","Joseph Gordon-Levitt","Elliot Page"]}';

// 2. Μετατροπή του JSON string σε αντικείμενο Javascript
const film = JSON.parse(film_json);

// 3. Προσθήκη δύο ηθοποιών στο τέλος της λίστας cast
film.cast.push("Tom Hardy", "Cillian Murphy");

// 4. Εκτύπωση στην κονσόλα ως JSON, με εσοχές 2 κενών για εύκολη ανάγνωση
console.log(JSON.stringify(film, null, 2));
