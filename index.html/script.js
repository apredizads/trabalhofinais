// Se já existir carrinho salvo no localStorage, carrega. Senão, cria vazio.
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// Adicionar ao carrinho
function adicionarAoCarrinho(produto) {
  let item = carrinho.find(p => p.nome === produto.nome);
  if (item) {
    item.quantidade++;
  } else {
    carrinho.push({...produto, quantidade: 1});
  }
  salvarCarrinho();
  atualizarCarrinho();
}

// Atualizar carrinho
function atualizarCarrinho() {
  let lista = document.getElementById("carrinho");
  if (!lista) return; // evita erro em páginas sem carrinho
  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    lista.innerHTML += `
      <li>
        ${item.nome} - R$${item.preco} x ${item.quantidade}
        <button onclick="removerItem('${item.nome}')">Remover</button>
      </li>
    `;
  });

  let totalEl = document.getElementById("total");
  if (totalEl) totalEl.innerText = "Total: R$" + total.toFixed(2);
}

// Remover item
function removerItem(nome) {
  carrinho = carrinho.filter(item => item.nome !== nome);
  salvarCarrinho();
  atualizarCarrinho();
}

// Salvar carrinho no localStorage
function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// Cadastro de cliente
document.addEventListener("DOMContentLoaded", () => {
  const cadastroForm = document.getElementById("cadastroForm");
  if (cadastroForm) {
    cadastroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dados = {
        nome: cadastroForm.nome.value,
        telefone: cadastroForm.telefone.value,
        email: cadastroForm.email.value,
        endereco: cadastroForm.endereco.value,
        lgpd: cadastroForm.lgpd.checked
      };
      localStorage.setItem("cliente", JSON.stringify(dados));
      alert("Cadastro realizado com sucesso!");
    });
  }

  // Mostrar campo de troco se escolher dinheiro
  const pagamentoRadios = document.querySelectorAll("input[name='pagamento']");
  pagamentoRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.value === "dinheiro") {
        document.getElementById("trocoArea").style.display = "block";
      } else {
        document.getElementById("trocoArea").style.display = "none";
      }
    });
  });
});

// Finalizar pedido com simulação de pagamento
function finalizarPedido() {
  let entrega = document.querySelector("input[name='entrega']:checked").value;
  let pagamento = document.querySelector("input[name='pagamento']:checked").value;
  let troco = pagamento === "dinheiro" ? document.getElementById("troco").value : null;

  const cliente = JSON.parse(localStorage.getItem("cliente")) || {};
  const pedido = {
    cliente,
    carrinho,
    entrega,
    pagamento,
    troco,
    status: "Em preparo"
  };

  localStorage.setItem("pedido", JSON.stringify(pedido));

  // Simulação de pagamento
  if (pagamento === "pix") {
    alert("Simulação: QR Code Pix gerado. Pagamento confirmado!");
  } else if (pagamento === "cartao") {
    alert("Simulação: Cartão processado com sucesso!");
  } else if (pagamento === "dinheiro") {
    alert(`Simulação: Pagamento em dinheiro. Troco para R$${troco}.`);
  }

  alert("Pedido finalizado! Sua comanda foi gerada.");
  carrinho = [];
  salvarCarrinho();
  atualizarCarrinho();
}


function atualizarCarrinho() {
  let lista = document.getElementById("carrinho");
  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    lista.innerHTML += `
      <li>
        ${item.nome} - R$${item.preco} x ${item.quantidade}
        <button onclick="removerItem('${item.nome}')">Remover</button>
      </li>
    `;
  });

  document.getElementById("total").innerText = "Total: R$" + total.toFixed(2);
}

function removerItem(nome) {
  carrinho = carrinho.filter(item => item.nome !== nome);
  atualizarCarrinho();
}

function finalizarPedido() {
  alert("Pedido finalizado! Sua comanda foi gerada.");
}
// Mostrar campo de troco se escolher dinheiro
document.addEventListener("DOMContentLoaded", () => {
  const pagamentoRadios = document.querySelectorAll("input[name='pagamento']");
  pagamentoRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.value === "dinheiro") {
        document.getElementById("trocoArea").style.display = "block";
      } else {
        document.getElementById("trocoArea").style.display = "none";
      }
    });
  });
});

function finalizarPedido() {
  let entrega = document.querySelector("input[name='entrega']:checked").value;
  let pagamento = document.querySelector("input[name='pagamento']:checked").value;
  let troco = pagamento === "dinheiro" ? document.getElementById("troco").value : null;

  alert(`Pedido finalizado!\nEntrega: ${entrega}\nPagamento: ${pagamento}${troco ? `\nTroco para: R$${troco}` : ""}\nSua comanda foi gerada.`);
}
function atualizarStatusPedido() {
  let pedido = JSON.parse(localStorage.getItem("pedido"));
  if (!pedido) return;

  // Etapas simuladas
  setTimeout(() => {
    pedido.status = "Saiu para entrega";
    localStorage.setItem("pedido", JSON.stringify(pedido));
    alert("Status atualizado: Saiu para entrega");
  }, 5000); // após 5 segundos

  setTimeout(() => {
    pedido.status = "Concluído";
    localStorage.setItem("pedido", JSON.stringify(pedido));
    alert("Status atualizado: Concluído");
  }, 10000); // após 10 segundos
}

// Chamar essa função ao finalizar pedido
function finalizarPedido() {
  let entrega = document.querySelector("input[name='entrega']:checked").value;
  let pagamento = document.querySelector("input[name='pagamento']:checked").value;
  let troco = pagamento === "dinheiro" ? document.getElementById("troco").value : null;

  const cliente = JSON.parse(localStorage.getItem("cliente")) || {};
  const pedido = {
    cliente,
    carrinho,
    entrega,
    pagamento,
    troco,
    status: "Em preparo"
  };

  localStorage.setItem("pedido", JSON.stringify(pedido));

  alert("Pedido finalizado! Sua comanda foi gerada.");
  carrinho = [];
  salvarCarrinho();
  atualizarCarrinho();

  atualizarStatusPedido(); // inicia simulação de progresso
}
function atualizarCarrinho() {
  let lista = document.getElementById("carrinho");
  if (!lista) return; // se não existe carrinho na página, sai da função

  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    lista.innerHTML += `
      <li>
        ${item.nome} - R$${item.preco} x ${item.quantidade}
        <button onclick="removerItem('${item.nome}')">Remover</button>
      </li>
    `;
  });

  let totalEl = document.getElementById("total");
  if (totalEl) totalEl.innerText = "Total: R$" + total.toFixed(2);
}
function atualizarCarrinho() {
  let lista = document.getElementById("carrinho");
  if (!lista) return; // se não existe carrinho na página, sai da função

  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    lista.innerHTML += `
      <li>
        ${item.nome} - R$${item.preco} x ${item.quantidade}
        <button onclick="removerItem('${item.nome}')">Remover</button>
      </li>
    `;
  });

  let totalEl = document.getElementById("total");
  if (totalEl) totalEl.innerText = "Total: R$" + total.toFixed(2);
}
function atualizarCarrinho() {
  let lista = document.getElementById("carrinho");
  if (!lista) return; // se não existe carrinho na página, sai da função

  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    lista.innerHTML += `
      <li>
        ${item.nome} - R$${item.preco} x ${item.quantidade}
        <button onclick="removerItem('${item.nome}')">Remover</button>
      </li>
    `;
  });

  let totalEl = document.getElementById("total");
  if (totalEl) totalEl.innerText = "Total: R$" + total.toFixed(2);
}
function atualizarCarrinho() {
  let lista = document.getElementById("carrinho");
  if (!lista) return; // se não existe carrinho na página, sai da função

  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    lista.innerHTML += `
      <li>
        ${item.nome} - R$${item.preco} x ${item.quantidade}
        <button onclick="removerItem('${item.nome}')">Remover</button>
      </li>
    `;
  });

  let totalEl = document.getElementById("total");
  if (totalEl) totalEl.innerText = "Total: R$" + total.toFixed(2);
}
function atualizarStatusPedido() {
  let pedido = JSON.parse(localStorage.getItem("pedido"));
  if (!pedido) return;

  setTimeout(() => {
    pedido.status = "Saiu para entrega";
    localStorage.setItem("pedido", JSON.stringify(pedido));
    alert("Status atualizado: Saiu para entrega");
  }, 5000);

  setTimeout(() => {
    pedido.status = "Concluído";
    localStorage.setItem("pedido", JSON.stringify(pedido));
    alert("Status atualizado: Concluído");
  }, 10000);
}
