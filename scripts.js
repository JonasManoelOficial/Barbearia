const form = document.getElementById("formContato");
const msg = document.querySelector(".msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  msg.textContent = "Mensagem enviada com sucesso!";
  form.reset();
});
