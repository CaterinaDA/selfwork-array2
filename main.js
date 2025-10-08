let numeri = [3, 5, 10, 2, 8];

// somma dei numeri
let somma = numeri.reduce((acc, n)=> acc + n, 0);

// media
let media = somma / numeri.length;
console.log(media);

// valori minori della media
let minori = numeri.filter((n)=> n < media);
console.log(minori);

// valori maggiori della media
let maggiori = numeri.filter((n)=> n > media);
console.log(maggiori);
