const produtos = []

function atualizarTela() {
  // Lista de produtos
  let listaHtml = "<h3>Produtos cadastrados:</h3>"
  produtos.forEach(produto => {
    listaHtml += `<p>${produto.nome} - R$${produto.preco.toFixed(2)} - Qtd: ${produto.quantidade} - Total: R$${produto.total.toFixed(2)}</p>`
  })
  document.getElementById("lista").innerHTML = listaHtml

  // Faturamento total
  let faturamento = produtos.reduce((acc, p) => acc + p.total, 0)
  document.getElementById("faturamento").innerHTML = `<h3>💰 Faturamento Total:</h3><p>R$${faturamento.toFixed(2)}</p>`

  // Produto mais vendido
  if (produtos.length > 0) {
    let maisVendido = produtos.reduce((max, p) => p.total > max.total ? p : max)
    document.getElementById("maisVendido").innerHTML = `🏆 Produto mais vendido: ${maisVendido.nome} (R$${maisVendido.total.toFixed(2)})`
  }
}

document.getElementById("form-produto").addEventListener("submit", function(e) {
  e.preventDefault()
  const nome = document.getElementById("nome").value
  const preco = parseFloat(document.getElementById("preco").value)
  const quantidade = parseInt(document.getElementById("quantidade").value)

  const produto = {
    nome,
    preco,
    quantidade,
    total: preco * quantidade
  }

  produtos.push(produto)

  atualizarTela()
  this.reset()
})
