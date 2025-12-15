const horariosPorServico = {
  corte: gerarHorarios(11, 20, 40),
  "corte-barba": gerarHorarios(11, 20, 40),
  domicilio: gerarHorarios(11, 20, 60),
};

function gerarHorarios(inicio, fim, intervalo) {
  const horarios = [];
  let minutos = inicio * 60;

  while (minutos + intervalo <= fim * 60) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    horarios.push(
      `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
    );
    minutos += intervalo;
  }

  return horarios;
}
const servicoSelect = document.getElementById("servico");
const horarioSelect = document.getElementById("horario");

function atualizarHorarios() {
  const servico = servicoSelect.value;
  horarioSelect.innerHTML = '<option value="">Selecione um horário</option>';

  if (!horariosPorServico[servico]) return;

  const agendados =
    JSON.parse(localStorage.getItem(`horarios_${servico}`)) || [];

  horariosPorServico[servico].forEach((hora) => {
    if (!agendados.includes(hora)) {
      const option = document.createElement("option");
      option.value = hora;
      option.textContent = hora;
      horarioSelect.appendChild(option);
    }
  });
}

servicoSelect.addEventListener("change", atualizarHorarios);


document.addEventListener("DOMContentLoaded", () => {

  const servicoSelect = document.getElementById("servico");
  const horarioSelect = document.getElementById("horario");
  const enderecoContainer = document.getElementById("endereco-container");
  const enderecoInput = document.getElementById("endereco");
  const resetBtn = document.getElementById("reset");

  console.log("JS carregado");

  const HORARIO_INICIO = 11;
  const HORARIO_FIM = 20;
  const INTERVALO = 40;

  const servicos = {
    "corte": { duracao: 40, preco: 40 },
    "corte-barba": { duracao: 40, preco: 55 },
    "domicilio": { duracao: 60, preco: 60 }
  };

  let horariosOcupados = JSON.parse(localStorage.getItem("horarios")) || [];

  function gerarHorarios() {
    const horarios = [];
    let hora = HORARIO_INICIO;
    let minuto = 0;

    while (hora < HORARIO_FIM) {
      horarios.push(`${String(hora).padStart(2, "0")}:${String(minuto).padStart(2, "0")}`);
      minuto += INTERVALO;
      if (minuto >= 60) {
        minuto -= 60;
        hora++;
      }
    }
    return horarios;
  }

  function atualizarHorarios() {
    horarioSelect.innerHTML = `<option value="">Selecione um horário</option>`;

    const servico = servicoSelect.value;
    if (!servico) return;

    const horariosBase = gerarHorarios();
    const duracao = servicos[servico].duracao;

    horariosBase.forEach((horario, index) => {
      if (duracao === 60 && horariosBase[index + 1] == null) return;

      if (horariosOcupados.includes(horario)) return;

      const option = document.createElement("option");
      option.value = horario;
      option.textContent = horario;
      horarioSelect.appendChild(option);
    });
  }

  servicoSelect.addEventListener("change", () => {
    enderecoContainer.style.display =
      servicoSelect.value === "domicilio" ? "block" : "none";
    atualizarHorarios();
  });

  resetBtn.addEventListener("click", () => {
    localStorage.removeItem("horarios");
    horariosOcupados = [];
    atualizarHorarios();
    alert("Agenda resetada");
  });

});
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;
  const servico = document.getElementById("servico").value;
  const horario = document.getElementById("horario").value;
  const enderecoInput = document.getElementById("endereco");
  const endereco = enderecoInput ? enderecoInput.value : "";
 
  // SALVAR HORÁRIO COMO OCUPADO
  const horariosAgendados =
    JSON.parse(localStorage.getItem(`horarios_${servico}`)) || [];

  horariosAgendados.push(horario);

  localStorage.setItem(
    `horarios_${servico}`,
    JSON.stringify(horariosAgendados)
  );


  if (!nome || !telefone || !servico || !horario) {
    alert("Preencha todos os campos!");
    return;
  }

  let mensagem = `Olá! Gostaria de confirmar um agendamento:\n\n`;
  mensagem += `👤 Nome: ${nome}\n`;
  mensagem += `✂️ Serviço: ${servico}\n`;
  mensagem += `⏰ Horário: ${horario}\n`;

  if (servico === "domicilio") {
    mensagem += `📍 Endereço: ${endereco}\n`;
  }

  mensagem += `\nObrigado!`;

  const telefoneBarbeiro = "5513996777907";
  const url = `https://wa.me/${telefoneBarbeiro}?text=${encodeURIComponent(
    mensagem
  )}`;

  window.open(url, "_blank");
});

