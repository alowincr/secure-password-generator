document.getElementById('length').addEventListener('input', function () {
  document.getElementById('lengthDisplay').textContent = this.value;
});

function generarPassword() {
  const lengthInput = document.getElementById("length");
  const length = +lengthInput.value;

  const config = {
    uppercase: document.getElementById("uppercase").checked,
    lowercase: document.getElementById("lowercase").checked,
    numbers: document.getElementById("numbers").checked,
    symbols: document.getElementById("symbols").checked,
  };

  // Validación de longitud mínima
  if (!length || length < 8) {
    return alertar("La longitud mínima es 8 caracteres.", "warning");
  }

  // Validación: al menos una opción debe estar seleccionada
  if (!config.uppercase && !config.lowercase && !config.numbers && !config.symbols) {
    return alertar("Selecciona al menos una opción de caracteres.", "error");
  }

  const charTypes = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+[]{}|;:,.<>?-=~"
  };

  let allChars = "", password = [];

  for (let key in config) {
    if (config[key]) {
      allChars += charTypes[key];
      password.push(randomChar(charTypes[key]));
    }
  }

  while (password.length < length) {
    password.push(randomChar(allChars));
  }

  document.getElementById("resultado").value = shuffle(password).join("");
  evaluarFortaleza(password.join(''));
}

function randomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function evaluarFortaleza(pass) {
  const strength = document.getElementById("strengthBar");
  const text = document.getElementById("strengthText");
  const score = [
    pass.length >= 8,
    pass.length >= 12,
    /[a-z]/.test(pass),
    /[A-Z]/.test(pass),
    /[0-9]/.test(pass),
    /[^A-Za-z0-9]/.test(pass),
    pass.length >= 16,
  ].filter(Boolean).length;

  strength.className = "strength-bar";
  if (score <= 2) {
    strength.classList.add("weak");
    text.textContent = "Nivel de Seguridad: Débil";
  } else if (score <= 4) {
    strength.classList.add("medium");
    text.textContent = "Nivel de Seguridad: Media";
  } else if (score <= 5) {
    strength.classList.add("strong");
    text.textContent = "Nivel de Seguridad: Fuerte";
  } else {
    strength.classList.add("very-strong");
    text.textContent = "Nivel de Seguridad: Muy Fuerte";
  }
}

function copiarPassword() {
  const input = document.getElementById("resultado");
  const btn = document.querySelector(".copy-btn");

  if (!input.value) return alertar("No hay contraseña para copiar.", "warning");

  navigator.clipboard.writeText(input.value).then(() => {
    btn.textContent = "¡Copiado!";
    setTimeout(() => btn.textContent = "Copiar", 1500);
    alertar("Contraseña copiada al portapapeles.", "success");
  }).catch(() => {
    input.select();
    document.execCommand("copy");
    alertar("Contraseña copiada (modo fallback).", "info");
  });
}

function alertar(msg, tipo = "info") {
  const alerta = document.createElement("div");
  alerta.className = `custom-alert ${tipo}`;
  alerta.textContent = msg;

  Object.assign(alerta.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "12px 16px",
    backgroundColor: tipo === "success" ? "#27AE60" :
                     tipo === "error" ? "#E74C3C" :
                     tipo === "warning" ? "#F39C12" : "#533A71",
    color: tipo === "warning" ? "#16213E" : "#fff",
    borderRadius: "8px",
    zIndex: 1000,
    fontWeight: "500",
  });

  document.body.appendChild(alerta);
  setTimeout(() => alerta.remove(), 3000);
}

