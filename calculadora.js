// ============================================================
// CALCULADORA BÁSICA - Sesión 6 Programación IV
// Operaciones: suma, resta, multiplicar, dividir, potencia, raíz
// ============================================================

// Operación seleccionada actualmente
let operacionActual = "suma";

// --- Selección de operación con los botones ---
const botones = document.querySelectorAll(".op-btn");

botones.forEach(function(btn) {
  btn.addEventListener("click", function() {
    // Quitar clase "active" de todos
    botones.forEach(function(b) {
      b.classList.remove("active");
    });

    // Marcar el botón clickeado como activo
    btn.classList.add("active");

    // Guardar la operación seleccionada
    operacionActual = btn.dataset.op;

    // Limpiar resultado anterior
    let resultadoEl = document.getElementById("resultado");
    resultadoEl.textContent = "Resultado: ";
    resultadoEl.classList.remove("error");

    // Si es raíz cuadrada, ocultar el segundo número
    let num2Field = document.getElementById("num2-field");
    if (operacionActual === "raiz") {
      num2Field.style.display = "none";
    } else {
      num2Field.style.display = "block";
      // Cambiar label según operación
      let num2Label = document.getElementById("num2-label");
      if (operacionActual === "potencia") {
        num2Label.textContent = "Exponente";
      } else {
        num2Label.textContent = "Número 2";
      }
    }
  });
});

// --- Función principal de cálculo ---
function calcular() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let resultadoEl = document.getElementById("resultado");

  // Limpiar clases anteriores
  resultadoEl.classList.remove("error");

  // Validar número 1
  if (isNaN(num1)) {
    resultadoEl.textContent = "❌ Ingresá un número válido en el campo 1";
    resultadoEl.classList.add("error");
    return;
  }

  // Validar número 2 (solo si no es raíz)
  if (operacionActual !== "raiz" && isNaN(num2)) {
    resultadoEl.textContent = "❌ Ingresá un número válido en el campo 2";
    resultadoEl.classList.add("error");
    return;
  }

  let resultado;

  // Calcular según la operación
  switch (operacionActual) {
    case "suma":
      resultado = num1 + num2;
      break;

    case "resta":
      resultado = num1 - num2;
      break;

    case "multiplicar":
      resultado = num1 * num2;
      break;

    case "dividir":
      if (num2 === 0) {
        resultadoEl.textContent = "❌ No se puede dividir por cero";
        resultadoEl.classList.add("error");
        return;
      }
      resultado = num1 / num2;
      break;

    // ⭐ HOMEWORK: Potencia (num1 elevado a num2)
    case "potencia":
      resultado = Math.pow(num1, num2);
      break;

    // ⭐ HOMEWORK: Raíz cuadrada (solo usa num1)
    case "raiz":
      if (num1 < 0) {
        resultadoEl.textContent = "❌ No existe raíz de un número negativo";
        resultadoEl.classList.add("error");
        return;
      }
      resultado = Math.sqrt(num1);
      break;

    default:
      resultadoEl.textContent = "❌ Operación inválida";
      resultadoEl.classList.add("error");
      return;
  }

  // Mostrar resultado redondeado a 2 decimales
  resultadoEl.textContent = "Resultado: " + resultado.toFixed(2);
}
