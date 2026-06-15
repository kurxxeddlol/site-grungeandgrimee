document.addEventListener("DOMContentLoaded", () => {
    let totalCarrinho = 0;
    
    const botoesAdicionar = document.querySelectorAll(".btn-add");
    const painelCarrinho = document.getElementById("cart");
    const textoTotal = document.getElementById("cart-total");

    if (botoesAdicionar.length > 0 && painelCarrinho && textoTotal) {
        
        botoesAdicionar.forEach(botao => {
            botao.addEventListener("click", (e) => {
                const nomeItem = e.target.getAttribute("data-item");
                const precoItem = parseFloat(e.target.getAttribute("data-price"));

                totalCarrinho += precoItem;
                textoTotal.textContent = totalCarrinho.toFixed(2);
                painelCarrinho.style.display = "block";

                // Feedback visual rápido de sucesso no clique
                const textoOriginal = botao.textContent;
                botao.textContent = "Adicionado! ✓";
                botao.style.background = "#ffffff";
                botao.style.color = "#000000";

                setTimeout(() => {
                    botao.textContent = textoOriginal;
                    botao.style.background = "";
                    botao.style.color = "";
                }, 800);
            });
        });

        painelCarrinho.addEventListener("click", () => {
            alert(`A redirecionar para o Checkout seguro.\nValor total das tuas reservas: ${totalCarrinho.toFixed(2)}€.\nPrepara-te para o moshpit!`);
            totalCarrinho = 0;
            textoTotal.textContent = "0.00";
            painelCarrinho.style.display = "none";
        });
    }
});