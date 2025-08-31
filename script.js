function abrirWhatsApp() {
  const numero = "5548991502321"; // número da sua esposa no formato internacional
  const mensagem = "Olá, gostaria de agendar um horário para Nail Design!";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}
