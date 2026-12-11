# Lista de Compras

Eu sou Lucas Duran, fundador da Luduranoficiall, e criei este produto web original. Eu criei esta lista para você organizar as compras por categoria, marcar o que já pegou e ver uma estimativa calculada somente com os preços que você mesmo digitar.

## Preço

* Português: a partir de R$ 29,90.
* Inglês: from US$ 6.
* Espanhol: desde 5 €.

## O que eu entrego

* Item por categoria, com quantidade, unidade e nota sua.
* Preço opcional digitado pela própria pessoa.
* Estimativa somente dos preços digitados, com aviso de itens sem preço.
* Totais por categoria e marca do que já foi comprado.
* Filtro, edição, exclusão, CSV e impressão.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Eu não consulto mercado, não conheço preço de loja e não prometo economia. A estimativa soma apenas os preços digitados pela pessoa.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado. Não há conta, servidor de dados, rastreador ou sincronização. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

A suíte cobre escape de HTML, validações, regras próprias do produto, resumo e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
