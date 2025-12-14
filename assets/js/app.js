const textoUsuario = prompt('Ingrese la(s) palabras');
const render = document.getElementById('render');

function verificar(x) {
  if (x === null || x === '' || x.trim() === '') {
    return false
  } return true
}


function normalizar(texto) {
  let x = texto.toLocaleLowerCase().trim();
  return x;
}


function calcular(texto) {
  let conteo = { a: 0, e: 0, i: 0, o: 0, u: 0 };
  for (let i = 0; i < texto.length; i++) {

    switch (texto[i]) {
      case 'a':
        conteo.a++
        break
      case 'e':
        conteo.e++
        break
      case 'i':
        conteo.i++
        break
      case 'o':
        conteo.o++
        break
      case 'u':
        conteo.u++
        break
    }
  }
  return conteo;
}


function renderizar(x) {
  render.innerHTML = `
  <p>
  Palabra(s): ${textoUsuario}<br>
  Vocales a: ${x.a} <br>
  Vocales e: ${x.e} <br>
  Vocales i: ${x.i} <br>
  Vocales o: ${x.o} <br>
  Vocales u: ${x.u}
  </p>
  `
}

if (verificar(textoUsuario) === true) {
  let resultadoNormalizar = normalizar(textoUsuario);
  let conteo = calcular(resultadoNormalizar);
  console.log(resultadoNormalizar);
  renderizar(conteo)
} else console.log("Ingresa un texto valido")

  