// ABAS
function abrirAba(id) {
  const abas = document.querySelectorAll(".aba");

  abas.forEach(aba => {
    aba.classList.remove("ativa");
  });

  document.getElementById(id).classList.add("ativa");
}

// DARK MODE
const btn = document.getElementById("darkBtn");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// FORMULÁRIO
document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  document.getElementById("msg").innerText =
    "Sua solicitação foi enviada com sucesso. A equipe da AMAS analisará seu cadastro.";

  this.reset();
});

function abrirAba(id) {
  document.querySelectorAll(".aba").forEach(sec => {
    sec.classList.remove("ativa");
  });

  document.getElementById(id).classList.add("ativa");
}

// LOGIN SIMPLES
function fazerLogin() {
  const user = document.getElementById("usuario").value;
  const pass = document.getElementById("senha").value;
  const msg = document.getElementById("mensagemLogin");

  // usuário e senha padrão
  if (user === "admin" && pass === "123") {
    msg.innerText = "Login realizado com sucesso!";
    msg.style.color = "green";

    // redireciona pra início
    abrirAba("inicio");
  } else {
    msg.innerText = "Usuário ou senha incorretos!";
    msg.style.color = "red";
  }
}