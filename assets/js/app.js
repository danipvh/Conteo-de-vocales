let cantidad = parseInt(prompt("Voy a contar las vocales de las palabras que escribas, ingresa la cantidad de palabras que quieres escribir: "));

let list = [];

for (let i = 0; i < cantidad; i++) {
  contador = i + 1;
  let palabra = prompt("Ingrese palabra número " + contador + ": ");
  list.push(palabra);
}

const contarVocales = (palabra) => {
  const vocales = ["a", "á", "e", "é", "i", "í", "o", "ó", "u", "ú"];
  let cantidadVocales = 0;
  for (const letra of palabra) {
    if (vocales.includes(letra.toLowerCase())) {
      cantidadVocales++;
    }
  }

  return cantidadVocales;
};


const palabraNueva = list.join("");
const vocales = contarVocales(palabraNueva);

console.log(`Total de vocales: ${vocales}`);
alert(`¡Listo! Se encontraron ${vocales} vocales en total.`);
document.getElementById('resultado').innerHTML = `vocales totales: ${vocales}`;