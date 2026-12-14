
function pegar(chave, padrao) {
  var dado = localStorage.getItem(chave);
  if (dado) {
    return JSON.parse(dado);
  }
  return padrao;
}

function salvar(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor));
}

function limpar(texto) {
  var div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function dinheiro(valor) {
  return "R$ " + Number(valor).toFixed(2).replace(".", ",");
}

function dataBonita(data) {
  return new Date(data).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

function registrarLog(texto) {
  var logs = pegar("logs", []);
  logs.unshift(new Date().toLocaleString("pt-BR") + " - " + texto);
  salvar("logs", logs.slice(0, 20));
}


var usuarios = pegar("usuarios_v2", null);
var partidas = pegar("partidas_v2", null);
var apostas = pegar("apostas_v2", []);

if (usuarios == null) {
  usuarios = [];
  salvar("usuarios_v2", usuarios);
}


if (partidas == null) {
  partidas = [
    { id: 5, casa: "Brasil", fora: "Argentina", data: "2026-11-26T21:00", oddCasa: 2.4, oddEmpate: 3.1, oddFora: 3.0, status: "aberta" },
    { id: 6, casa: "Brasil", fora: "Colômbia", data: "2026-11-29T20:00", oddCasa: 1.7, oddEmpate: 3.6, oddFora: 5.0, status: "aberta" },
    { id: 7, casa: "Brasil", fora: "Uruguai", data: "2026-12-03T21:30", oddCasa: 2.0, oddEmpate: 3.3, oddFora: 3.8, status: "aberta" },
    { id: 8, casa: "Grêmio", fora: "Internacional", data: "2026-11-23T16:00", oddCasa: 2.5, oddEmpate: 3.0, oddFora: 2.9, status: "aberta" },
    { id: 9, casa: "Atlético-MG", fora: "Cruzeiro", data: "2026-11-24T20:00", oddCasa: 2.3, oddEmpate: 3.2, oddFora: 3.1, status: "aberta" },
    { id: 10, casa: "Bahia", fora: "Fortaleza", data: "2026-11-25T19:30", oddCasa: 1.95, oddEmpate: 3.3, oddFora: 3.9, status: "aberta" }
  ];
}

salvar("partidas_v2", partidas);

var jogosHistoricos = [
  {
    id: 11,
    casa: "Coritiba",
    fora: "Flamengo",
    data: "2026-11-29",
    golsCasa: 2,
    golsFora: 2,
    status: "finalizada",
    estatisticas: {
      posseCasa: 36,
      posseFora: 64,
      finalizacoesCasa: 16,
      finalizacoesFora: 20,
      finalizacoesGolCasa: 7,
      finalizacoesGolFora: 7,
      escanteiosCasa: 2,
      escanteiosFora: 5,
      passesCasa: 363,
      passesFora: 643,
      cartoesAmarelosCasa: 3,
      cartoesAmarelosFora: 1,
      faltasCasa: 16,
      faltasFora: 11
    }
  },
  {
    id: 12,
    casa: "Vitória",
    fora: "Santos",
    data: "2026-11-29",
    golsCasa: 2,
    golsFora: 3,
    status: "finalizada"
  },
  {
    id: 13,
    casa: "Corinthians",
    fora: "Grêmio",
    data: "2026-11-29",
    golsCasa: 3,
    golsFora: 1,
    status: "finalizada"
  },
  {
    id: 14,
    casa: "Internacional",
    fora: "Bragantino",
    data: "2026-11-29",
    golsCasa: 1,
    golsFora: 0,
    status: "finalizada"
  },
  {
    id: 15,
    casa: "Mirassol",
    fora: "Athletico-PR",
    data: "2026-11-29",
    golsCasa: 3,
    golsFora: 0,
    status: "finalizada"
  },
  {
    id: 16,
    casa: "Atlético-MG",
    fora: "Vasco",
    data: "2026-11-29",
    golsCasa: 0,
    golsFora: 2,
    status: "finalizada"
  }
];


for (var si = 0; si < partidas.length; si++) {
  if (!partidas[si].estatisticas) {
    partidas[si].estatisticas = {
      posseCasa: 52, posseFora: 48,
      finalizacoesCasa: 10, finalizacoesFora: 8,
      noGolCasa: 4, noGolFora: 3,
      escanteiosCasa: 5, escanteiosFora: 4,
      faltasCasa: 12, faltasFora: 14,
      amarelosCasa: 2, amarelosFora: 3,
      vermelhosCasa: 0, vermelhosFora: 0
    };
  }
}
salvar("partidas_v2", partidas);

jogosHistoricos.forEach(function(jogo) {
  var indice = partidas.findIndex(function(p) { return p.id === jogo.id; });
  if (indice === -1) partidas.push(jogo);
  else partidas[indice] = Object.assign({}, partidas[indice], jogo);
});

salvar("partidas_v2", partidas);


var escudosTimes = {
    "Remo": "4936",
    "Vitória": "3457",
    "Santos": "2674",
    "Flamengo": "819",
    "Palmeiras": "2029",
    "Corinthians": "874",
    "São Paulo": "2026",
    "Botafogo": "6086",
    "Fluminense": "3445",
    "Grêmio": "6273",
    "Internacional": "6271",
    "Atlético-MG": "3447",
    "Cruzeiro": "2028",
    "Bahia": "9967",
    "Fortaleza": "6272",
    "Brasil": "8740",
    "Argentina": "202",
    "Colômbia": "208",
    "Uruguai": "203",
    "Vasco": "3454",
    "Vasco da Gama": "3454",
    "Bragantino": "607",
    "Coritiba": "3456",
    "Mirassol": "9169",
    "Athletico-PR": "3458",
    "Athletico Paranaense": "3457",
    "Chapecoense": "9318"
};

var escudosAlternativos = {
  "bragantino": "https://a.espncdn.com/i/teamlogos/soccer/500/6079.png",
  "brasil": "https://assets.footylogos.com/logos/brazil-national-team/brazil-national-team-logo-footylogos.svg",
  "internacional": "https://assets.footylogos.com/logos/sc-internacional/sc-internacional-logo-footylogos.svg",
  "atleticomg": "https://assets.footylogos.com/logos/atletico-mineiro/atletico-mineiro-logo-footylogos.svg",
  "cruzeiro": "https://assets.footylogos.com/logos/cruzeiro/cruzeiro-logo-footylogos.svg"
};

function chaveTime(nome) {
  return String(nome || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

var escudosPorNome = {};
Object.keys(escudosTimes).forEach(function(nome) { escudosPorNome[chaveTime(nome)] = escudosTimes[nome]; });

function timeHtml(nome) {
  var chave = chaveTime(nome);
  var idEscudo = escudosPorNome[chave];
  var urlAlternativa = escudosAlternativos[chave];
  var urlEscudo = urlAlternativa || (idEscudo ? "https://a.espncdn.com/i/teamlogos/soccer/500/" + idEscudo + ".png" : "");
  var imagem = urlEscudo
    ? '<img class="escudo-time" src="' + urlEscudo + '" alt="Escudo do ' + limpar(nome) + '">'
    : '<span class="escudo-fallback">⚽</span>';
  return '<div class="time">' + imagem + '<span>' + limpar(nome) + '</span></div>';
}

function confronto(p, meio) {
  return '<div class="times">' + timeHtml(p.casa) + '<strong class="meio">' + meio + "</strong>" + timeHtml(p.fora) + '</div>';
}

var usuarioLogado = null;
var apostaAtual = null;


function mostrarTela(nome) {
  if (nome == "admin" && (!usuarioLogado || !usuarioLogado.admin)) {
    alert("Acesso permitido somente ao administrador.");
    return;
  }
  var telas = document.querySelectorAll(".tela");
  for (var i = 0; i < telas.length; i++) telas[i].classList.add("escondido");
  document.getElementById("tela-" + nome).classList.remove("escondido");

  if (nome == "login") mostrarLogin();
  if (nome == "partidas") listarPartidas();
  if (nome == "resultados") listarResultados();
  if (nome == "apostas") listarApostas();
  if (nome == "admin") abrirAdmin("partidas");
}

function atualizarTopo() {
  document.getElementById("nomeUsuario").textContent = usuarioLogado.nome;
  document.getElementById("saldo").textContent = usuarioLogado.admin ? "ADMINISTRADOR" : dinheiro(usuarioLogado.saldo);
  document.getElementById("botaoAdmin").classList.toggle("escondido", !usuarioLogado.admin);
  document.getElementById("botaoSaldo").classList.toggle("escondido", usuarioLogado.admin);
}

function salvarUsuarioLogado() {
  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email == usuarioLogado.email) {
      usuarios[i] = usuarioLogado;
    }
  }
  salvar("usuarios_v2", usuarios);
  atualizarTopo();
}


function fazerCadastro(evento) {
  evento.preventDefault();

  var nome = document.getElementById("cadNome").value.trim();
  var email = document.getElementById("cadEmail").value.trim().toLowerCase();
  var senha = document.getElementById("cadSenha").value;
  var maior = document.getElementById("cadIdade").checked;

  if (email === "admin@gmail.com") {
    alert("Esse e-mail é reservado para a administração.");
    return;
  }
  if (senha.length < 6) {
    alert("A senha precisa ter pelo menos 6 caracteres.");
    return;
  }
  if (!maior) {
    alert("Só é permitido para maiores de 18 anos.");
    return;
  }
  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email == email) {
      alert("Esse e-mail já está cadastrado.");
      return;
    }
  }

  usuarios.push({ nome: nome, email: email, senha: senha, saldo: 0 });
  salvar("usuarios_v2", usuarios);
  registrarLog("Novo usuário cadastrado: " + email);

  alert("Conta criada! Agora é só entrar.");
  evento.target.reset();
  mostrarLogin();
  document.getElementById("loginEmail").value = email;
  document.getElementById("loginSenha").focus();
}

function mostrarCadastro(evento) {
  if (evento) evento.preventDefault();
  document.getElementById("formLogin").classList.add("escondido");
  document.getElementById("formCadastro").classList.remove("escondido");
}

function mostrarLogin(evento) {
  if (evento) evento.preventDefault();
  document.getElementById("formCadastro").classList.add("escondido");
  document.getElementById("formLogin").classList.remove("escondido");
}

function fazerLogin(evento) {
  evento.preventDefault();

  var email = document.getElementById("loginEmail").value.trim().toLowerCase();
  var senha = document.getElementById("loginSenha").value;

  if (email === "admin@gmail.com" && senha === "1234567") {
    entrar({ nome: "Administrador", email: email, saldo: 0, admin: true });
    return;
  }

  for (var i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email == email && usuarios[i].senha == senha) {
      entrar(usuarios[i]);
      return;
    }
  }
  alert("E-mail ou senha errados. Se ainda não tem conta, clique em Registrar.");
}

function entrar(usuario) {
  usuarioLogado = usuario;
  sessionStorage.setItem("logado", usuario.email);
  sessionStorage.setItem("tipoLogado", usuario.admin ? "admin" : "usuario");
  registrarLog("Login: " + usuario.email);
  document.getElementById("topo").classList.remove("escondido");
  atualizarTopo();
  mostrarTela(usuario.admin ? "admin" : "partidas");
}

function sair() {
  usuarioLogado = null;
  sessionStorage.removeItem("logado");
  sessionStorage.removeItem("tipoLogado");
  document.getElementById("topo").classList.add("escondido");
  cancelarAposta();
  mostrarTela("login");
}

function depositar() {
  var valor = Number(prompt("Quanto quer adicionar? (dinheiro fictício)"));
  if (valor > 0) {
    usuarioLogado.saldo = usuarioLogado.saldo + valor;
    salvarUsuarioLogado();
    registrarLog(usuarioLogado.email + " depositou " + dinheiro(valor));
  }
}


function achaPartida(id) {
  for (var i = 0; i < partidas.length; i++) {
    if (partidas[i].id == id) return partidas[i];
  }
  return null;
}

function nomeEscolha(partida, escolha) {
  if (escolha == "casa") return partida.casa;
  if (escolha == "fora") return partida.fora;
  return "Empate";
}

function listarPartidas() {
  var html = "";
  for (var i = 0; i < partidas.length; i++) {
    var p = partidas[i];
    if (p.status != "aberta") continue;

    html += '<div class="partida">';
    html += confronto(p, "x");
    html += "<small>" + dataBonita(p.data) + "</small>";
    html += '<div class="titulo-odds">ODDS DA PARTIDA</div>';
    html += '<div class="odds">';
    html += `<button onclick="escolherAposta(${p.id}, 'casa')"><span class="odd-tipo">1 · ${limpar(p.casa)}</span><strong class="odd-valor">${Number(p.oddCasa).toFixed(2)}</strong></button>`;
    html += `<button onclick="escolherAposta(${p.id}, 'empate')"><span class="odd-tipo">X · Empate</span><strong class="odd-valor">${Number(p.oddEmpate).toFixed(2)}</strong></button>`;
    html += `<button onclick="escolherAposta(${p.id}, 'fora')"><span class="odd-tipo">2 · ${limpar(p.fora)}</span><strong class="odd-valor">${Number(p.oddFora).toFixed(2)}</strong></button>`;
    html += "</div></div>";
  }
  if (html == "") html = "<p>Nenhuma partida aberta no momento.</p>";
  document.getElementById("listaPartidas").innerHTML = html;
}

function escolherAposta(id, escolha) {
  var p = achaPartida(id);
  var odd = p.oddCasa;
  if (escolha == "empate") odd = p.oddEmpate;
  if (escolha == "fora") odd = p.oddFora;

  apostaAtual = { partidaId: id, escolha: escolha, odd: odd };

  document.getElementById("textoAposta").textContent =
    p.casa + " x " + p.fora + " | Palpite: " + nomeEscolha(p, escolha) + " | Odd: " + odd.toFixed(2);
  document.getElementById("valorAposta").value = "";
  document.getElementById("retornoPossivel").textContent = "R$ 0,00";
  document.getElementById("boxAposta").classList.remove("escondido");
}

function calcularRetorno() {
  var valor = Number(document.getElementById("valorAposta").value);
  if (apostaAtual) {
    document.getElementById("retornoPossivel").textContent = dinheiro(valor * apostaAtual.odd);
  }
}

function cancelarAposta() {
  apostaAtual = null;
  document.getElementById("boxAposta").classList.add("escondido");
}

function confirmarAposta() {
  var valor = Number(document.getElementById("valorAposta").value);
  var p = achaPartida(apostaAtual.partidaId);

  if (valor < 1) {
    alert("A aposta mínima é R$ 1,00.");
    return;
  }
  if (valor > usuarioLogado.saldo) {
    alert("Saldo insuficiente. Clique em + Saldo para adicionar.");
    return;
  }
  if (p.status != "aberta") {
    alert("Essa partida já foi encerrada.");
    return;
  }

  var ok = confirm("Apostar " + dinheiro(valor) + " em " + nomeEscolha(p, apostaAtual.escolha) + "?");
  if (!ok) return;

  usuarioLogado.saldo = usuarioLogado.saldo - valor;
  salvarUsuarioLogado();

  apostas.push({
    id: Date.now(),
    email: usuarioLogado.email,
    partidaId: p.id,
    escolha: apostaAtual.escolha,
    odd: apostaAtual.odd,
    valor: valor,
    status: "pendente",
    retorno: 0
  });
  salvar("apostas_v2", apostas);
  registrarLog(usuarioLogado.email + " apostou " + dinheiro(valor) + " em " + p.casa + " x " + p.fora);

  cancelarAposta();
  alert("Aposta registrada!");
}


function listarResultados() {
  var html = "";
  for (var i = 0; i < partidas.length; i++) {
    var p = partidas[i];
    if (p.status != "finalizada") continue;

    html += '<div class="partida">' + confronto(p, p.golsCasa + " x " + p.golsFora);
    if (p.historico) {
      html += '<small><strong>' + limpar(p.competicao || 'Resultado da partida') + '</strong></small>';
      html += '<small>Estádio: ' + limpar(p.estadio) + '</small>';
      html += '<small>' + limpar(p.gols) + '</small>';
    }
    html += "<small>" + dataBonita(p.data) + "</small>";
    html += '<div class="odds odds-historicas"><div class="odd-historica"><span class="odd-tipo">1 · ' + limpar(p.casa) + '</span><strong class="odd-valor">' + Number(p.oddCasa || 0).toFixed(2) + '</strong></div>';
    html += '<div class="odd-historica"><span class="odd-tipo">X · Empate</span><strong class="odd-valor">' + Number(p.oddEmpate || 0).toFixed(2) + '</strong></div>';
    html += '<div class="odd-historica"><span class="odd-tipo">2 · ' + limpar(p.fora) + '</span><strong class="odd-valor">' + Number(p.oddFora || 0).toFixed(2) + '</strong></div></div>';
    html += '<small class="aviso-odd-historica">Odds históricas demonstrativas (1 / X / 2)</small>';
    html += '<div class="estatisticas"><strong>Estatísticas completas</strong>' + estatisticasHtml(p) + '</div></div>';
  }
  if (html == "") html = "<p>Ainda não há resultados.</p>";
  document.getElementById("listaResultados").innerHTML = html;
}

function listarApostas() {
  var html = "";
  for (var i = apostas.length - 1; i >= 0; i--) {
    var a = apostas[i];
    if (a.email != usuarioLogado.email) continue;

    var p = achaPartida(a.partidaId);
    if (!p) continue;
    var situacao = "Pendente";
    if (a.status == "ganhou") situacao = "Ganhou " + dinheiro(a.retorno);
    if (a.status == "perdeu") situacao = "Perdeu";

    html += "<tr>";
    html += "<td>" + limpar(p.casa) + " x " + limpar(p.fora) + "</td>";
    html += "<td>" + limpar(nomeEscolha(p, a.escolha)) + "</td>";
    html += "<td>" + a.odd.toFixed(2) + "</td>";
    html += "<td>" + dinheiro(a.valor) + "</td>";
    html += '<td class="' + a.status + '">' + situacao + "</td>";
    html += "</tr>";
  }
  if (html == "") html = '<tr><td colspan="5">Você ainda não fez apostas.</td></tr>';
  document.getElementById("tabelaApostas").innerHTML = html;
}



// ---------- ESTATÍSTICAS E ÁREA ADMINISTRATIVA ----------

function estatisticasHtml(p) {
  var e = p.estatisticas || {};
  var linhas = [
    ["Posse de bola", (e.posseCasa || 0) + "%", (e.posseFora || 0) + "%"],
    ["Finalizações", e.finalizacoesCasa || 0, e.finalizacoesFora || 0],
    ["Finalizações no gol", e.noGolCasa || 0, e.noGolFora || 0],
    ["Escanteios", e.escanteiosCasa || 0, e.escanteiosFora || 0],
    ["Faltas", e.faltasCasa || 0, e.faltasFora || 0],
    ["Cartões amarelos", e.amarelosCasa || 0, e.amarelosFora || 0],
    ["Cartões vermelhos", e.vermelhosCasa || 0, e.vermelhosFora || 0]
  ];
  var h = '<table class="tabela-estatisticas"><thead><tr><th>' + limpar(p.casa) + '</th><th>Estatística</th><th>' + limpar(p.fora) + '</th></tr></thead><tbody>';
  for (var i = 0; i < linhas.length; i++) {
    h += "<tr><td>" + linhas[i][1] + "</td><td>" + linhas[i][0] + "</td><td>" + linhas[i][2] + "</td></tr>";
  }
  return h + "</tbody></table>";
}

function abrirAdmin(aba) {
  if (!usuarioLogado || !usuarioLogado.admin) return;
  document.getElementById("adminConteudo").innerHTML = "";
  document.querySelectorAll(".admin-aba").forEach(function(b) {
    b.classList.toggle("ativa", b.getAttribute("data-aba") === aba);
  });
  if (aba === "partidas") adminPartidas();
  if (aba === "usuarios") adminUsuarios();
  if (aba === "apostas") adminApostas();
  if (aba === "relatorios") adminRelatorios();
  if (aba === "logs") adminLogs();
}

function adminPartidas() {
  var h = '<div class="caixa"><h3>Cadastrar partida</h3><form id="formNovaPartida" onsubmit="salvarNovaPartida(event)" class="form-admin">' +
    '<input id="novaCasa" placeholder="Time da casa" required><input id="novaFora" placeholder="Time visitante" required>' +
    '<input id="novaData" type="datetime-local" required>' +
    '<input id="novaOddCasa" type="number" min="1.01" step="0.01" placeholder="Odd casa" required>' +
    '<input id="novaOddEmpate" type="number" min="1.01" step="0.01" placeholder="Odd empate" required>' +
    '<input id="novaOddFora" type="number" min="1.01" step="0.01" placeholder="Odd visitante" required>' +
    '<button type="submit">Cadastrar partida</button></form></div>';
  h += '<h3>Partidas cadastradas</h3><div class="tabela-responsiva"><table><thead><tr><th>Partida</th><th>Data</th><th>Odds (casa / empate / fora)</th><th>Status</th><th>Ações</th></tr></thead><tbody>';
  partidas.forEach(function(p) {
    h += '<tr><td>' + limpar(p.casa) + ' x ' + limpar(p.fora) + '</td><td>' + dataBonita(p.data) +
      '</td><td><input class="odd-editar" id="oc' + p.id + '" type="number" min="1.01" step="0.01" value="' + p.oddCasa + '">' +
      '<input class="odd-editar" id="oe' + p.id + '" type="number" min="1.01" step="0.01" value="' + p.oddEmpate + '">' +
      '<input class="odd-editar" id="of' + p.id + '" type="number" min="1.01" step="0.01" value="' + p.oddFora + '">' +
      '</td><td>' + p.status + '</td><td><button onclick="atualizarOdds(' + p.id + ')">Salvar odds</button> ' +
      '<button class="cinza" onclick="editarEstatisticas(' + p.id + ')">Estatísticas</button> ';
    if (p.status === "aberta") h += '<button onclick="finalizarPartida(' + p.id + ')">Finalizar</button> ';
    h += '<button class="vermelho" onclick="excluirPartida(' + p.id + ')">Excluir</button></td></tr>';
  });
  h += '</tbody></table></div>';
  document.getElementById("adminConteudo").innerHTML = h;
}

function salvarNovaPartida(ev) {
  ev.preventDefault();
  var casa = document.getElementById("novaCasa").value.trim();
  var fora = document.getElementById("novaFora").value.trim();
  var data = document.getElementById("novaData").value;
  var oc = Number(document.getElementById("novaOddCasa").value);
  var oe = Number(document.getElementById("novaOddEmpate").value);
  var of = Number(document.getElementById("novaOddFora").value);
  if (!casa || !fora || casa.toLowerCase() === fora.toLowerCase() || !data || oc <= 1 || oe <= 1 || of <= 1) {
    alert("Confira os dados da partida e as odds (maiores que 1)."); return;
  }
  partidas.push({ id: Date.now(), casa: casa, fora: fora, data: data, oddCasa: oc, oddEmpate: oe, oddFora: of, status: "aberta",
    estatisticas: { posseCasa: 50, posseFora: 50, finalizacoesCasa: 0, finalizacoesFora: 0, noGolCasa: 0, noGolFora: 0, escanteiosCasa: 0, escanteiosFora: 0, faltasCasa: 0, faltasFora: 0, amarelosCasa: 0, amarelosFora: 0, vermelhosCasa: 0, vermelhosFora: 0 } });
  salvar("partidas_v2", partidas); registrarLog("Administrador cadastrou " + casa + " x " + fora);
  adminPartidas();
}

function atualizarOdds(id) {
  var p = achaPartida(id);
  var oc = Number(document.getElementById("oc" + id).value);
  var oe = Number(document.getElementById("oe" + id).value);
  var of = Number(document.getElementById("of" + id).value);
  if (oc <= 1 || oe <= 1 || of <= 1) { alert("Todas as odds precisam ser maiores que 1."); return; }
  p.oddCasa = oc; p.oddEmpate = oe; p.oddFora = of;
  salvar("partidas_v2", partidas); registrarLog("Administrador alterou odds da partida " + id);
  alert("Odds atualizadas."); adminPartidas();
}

function editarEstatisticas(id) {
  var p = achaPartida(id), e = p.estatisticas || {};
  var campos = [
    ["posseCasa","Posse casa (%)",e.posseCasa],["posseFora","Posse visitante (%)",e.posseFora],
    ["finalizacoesCasa","Finalizações casa",e.finalizacoesCasa],["finalizacoesFora","Finalizações visitante",e.finalizacoesFora],
    ["noGolCasa","No gol casa",e.noGolCasa],["noGolFora","No gol visitante",e.noGolFora],
    ["escanteiosCasa","Escanteios casa",e.escanteiosCasa],["escanteiosFora","Escanteios visitante",e.escanteiosFora],
    ["faltasCasa","Faltas casa",e.faltasCasa],["faltasFora","Faltas visitante",e.faltasFora],
    ["amarelosCasa","Amarelos casa",e.amarelosCasa],["amarelosFora","Amarelos visitante",e.amarelosFora],
    ["vermelhosCasa","Vermelhos casa",e.vermelhosCasa],["vermelhosFora","Vermelhos visitante",e.vermelhosFora]
  ];
  var h = '<div class="caixa"><h3>Estatísticas: ' + limpar(p.casa) + ' x ' + limpar(p.fora) + '</h3><div class="grade-admin">';
  campos.forEach(function(c) { h += '<label>' + c[1] + '<input id="stat_' + c[0] + '" type="number" min="0" max="' + (c[0].indexOf("posse") === 0 ? 100 : 999) + '" value="' + (c[2] || 0) + '"></label>'; });
  h += '</div><button onclick="salvarEstatisticas(' + id + ')">Salvar estatísticas</button> <button class="cinza" onclick="adminPartidas()">Voltar</button></div>';
  document.getElementById("adminConteudo").innerHTML = h;
}

function salvarEstatisticas(id) {
  var p = achaPartida(id), e = {};
  ["posseCasa","posseFora","finalizacoesCasa","finalizacoesFora","noGolCasa","noGolFora","escanteiosCasa","escanteiosFora","faltasCasa","faltasFora","amarelosCasa","amarelosFora","vermelhosCasa","vermelhosFora"].forEach(function(k) {
    e[k] = Number(document.getElementById("stat_" + k).value);
  });
  if (e.posseCasa + e.posseFora !== 100) { alert("A soma da posse de bola deve ser 100%."); return; }
  if (e.noGolCasa > e.finalizacoesCasa || e.noGolFora > e.finalizacoesFora) { alert("Finalizações no gol não podem superar o total de finalizações."); return; }
  p.estatisticas = e; salvar("partidas_v2", partidas); registrarLog("Administrador atualizou estatísticas da partida " + id);
  alert("Estatísticas salvas."); adminPartidas();
}

function finalizarPartida(id) {
  var p = achaPartida(id);
  var gc = prompt("Gols do " + p.casa + ":");
  if (gc === null) return;
  var gf = prompt("Gols do " + p.fora + ":");
  if (gf === null) return;
  if (gc.trim() === "" || gf.trim() === "" || !Number.isInteger(Number(gc)) || !Number.isInteger(Number(gf)) || Number(gc) < 0 || Number(gf) < 0) {
    alert("Informe placares válidos."); return;
  }
  p.golsCasa = Number(gc); p.golsFora = Number(gf); p.status = "finalizada";
  var resultado = p.golsCasa > p.golsFora ? "casa" : (p.golsCasa < p.golsFora ? "fora" : "empate");
  apostas.forEach(function(a) {
    if (a.partidaId !== p.id || a.status !== "pendente") return;
    if (a.escolha === resultado) {
      a.status = "ganhou"; a.retorno = a.valor * a.odd;
      var u = usuarios.find(function(x) { return x.email === a.email; });
      if (u) { u.saldo = Number(u.saldo || 0) + a.retorno; }
    } else { a.status = "perdeu"; a.retorno = 0; }
  });
  salvar("partidas_v2", partidas); salvar("apostas_v2", apostas); salvar("usuarios_v2", usuarios);
  registrarLog("Administrador finalizou " + p.casa + " x " + p.fora + " (" + gc + " x " + gf + ")");
  alert("Partida finalizada e apostas liquidadas."); adminPartidas();
}

function excluirPartida(id) {
  var p = achaPartida(id);
  if (!confirm("Excluir " + p.casa + " x " + p.fora + "? A exclusão também remove as apostas dessa partida.")) return;
  partidas = partidas.filter(function(x) { return x.id !== id; });
  apostas = apostas.filter(function(a) { return a.partidaId !== id; });
  salvar("partidas_v2", partidas); salvar("apostas_v2", apostas);
  registrarLog("Administrador excluiu a partida " + id); adminPartidas();
}

function adminUsuarios() {
  var h = '<h3>Usuários cadastrados (' + usuarios.length + ')</h3><div class="tabela-responsiva"><table><thead><tr><th>Nome</th><th>E-mail</th><th>Saldo</th><th>Ações</th></tr></thead><tbody>';
  usuarios.forEach(function(u) {
    h += '<tr><td>' + limpar(u.nome) + '</td><td>' + limpar(u.email) + '</td><td>' + dinheiro(u.saldo) + '</td><td><button class="vermelho" onclick="excluirUsuario(\'' + encodeURIComponent(u.email) + '\')">Excluir</button></td></tr>';
  });
  h += '</tbody></table></div>';
  document.getElementById("adminConteudo").innerHTML = h;
}

function excluirUsuario(emailCod) {
  var email = decodeURIComponent(emailCod);
  if (!confirm("Excluir a conta " + email + "?")) return;
  usuarios = usuarios.filter(function(u) { return u.email !== email; });
  salvar("usuarios_v2", usuarios); registrarLog("Administrador excluiu usuário " + email); adminUsuarios();
}

function adminApostas() {
  var h = '<h3>Todas as apostas (' + apostas.length + ')</h3><div class="tabela-responsiva"><table><thead><tr><th>Usuário</th><th>Partida</th><th>Palpite</th><th>Odd</th><th>Valor</th><th>Status</th><th>Retorno</th></tr></thead><tbody>';
  apostas.slice().reverse().forEach(function(a) {
    var p = achaPartida(a.partidaId);
    h += '<tr><td>' + limpar(a.email) + '</td><td>' + (p ? limpar(p.casa + " x " + p.fora) : "Partida removida") + '</td><td>' + (p ? limpar(nomeEscolha(p,a.escolha)) : a.escolha) + '</td><td>' + Number(a.odd).toFixed(2) + '</td><td>' + dinheiro(a.valor) + '</td><td>' + a.status + '</td><td>' + dinheiro(a.retorno || 0) + '</td></tr>';
  });
  h += '</tbody></table></div>';
  document.getElementById("adminConteudo").innerHTML = h;
}

function adminRelatorios() {
  var totalApostado = apostas.reduce(function(s,a) { return s + Number(a.valor || 0); }, 0);
  var pendentes = apostas.filter(function(a) { return a.status === "pendente"; }).length;
  var ganhas = apostas.filter(function(a) { return a.status === "ganhou"; }).length;
  var perdidas = apostas.filter(function(a) { return a.status === "perdeu"; }).length;
  var h = '<div class="cards-relatorio">' +
    '<div class="caixa"><small>Usuários cadastrados</small><h2>' + usuarios.length + '</h2></div>' +
    '<div class="caixa"><small>Total de partidas</small><h2>' + partidas.length + '</h2></div>' +
    '<div class="caixa"><small>Total de apostas</small><h2>' + apostas.length + '</h2></div>' +
    '<div class="caixa"><small>Valor apostado (fictício)</small><h2>' + dinheiro(totalApostado) + '</h2></div>' +
    '<div class="caixa"><small>Apostas pendentes</small><h2>' + pendentes + '</h2></div>' +
    '<div class="caixa"><small>Ganharam / perderam</small><h2>' + ganhas + ' / ' + perdidas + '</h2></div></div>';
  document.getElementById("adminConteudo").innerHTML = h;
}

function adminLogs() {
  var logs = pegar("logs", []);
  var h = '<h3>Últimas atividades registradas</h3><div class="caixa"><ul class="lista-logs">';
  if (!logs.length) h += "<li>Nenhuma atividade registrada.</li>";
  logs.forEach(function(l) { h += "<li>" + limpar(l) + "</li>"; });
  h += '</ul></div>';
  document.getElementById("adminConteudo").innerHTML = h;
}


var emailSalvo = sessionStorage.getItem("logado");
if (emailSalvo === "admin@gmail.com" && sessionStorage.getItem("tipoLogado") === "admin") {
  entrar({ nome: "Administrador", email: emailSalvo, saldo: 0, admin: true });
} else if (emailSalvo) {
  for (var x = 0; x < usuarios.length; x++) {
    if (usuarios[x].email == emailSalvo) entrar(usuarios[x]);
  }
}
