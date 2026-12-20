# Palco Hub

Painel de operação para quem vende em live: influencers, afiliados do TikTok Shop e equipes pequenas. É um único arquivo HTML que roda no navegador: sem cadastro, sem servidor, sem mensalidade. Os dados ficam só no seu aparelho.

![Tela inicial](docs/capa.png)

## O que ele faz

- **Mostra a meta da próxima live** num anel de progresso. Depois de três lives seguidas na meta, ela sobe sozinha.
- **Monta a fila da live:** você escolhe os produtos, ordena e vê quanto cada venda rende de comissão.
- **Conta as vendas ao vivo.** Deixe a aba Live aberta num segundo aparelho: quem está no apoio toca em + a cada venda.
- **Segue um roteiro com cronômetro.** São quatro formatos prontos (giro de produtos, perguntas e respostas, unboxing e live com marca), com frases de abertura e respostas para as objeções mais comuns.
- **Planeja o conteúdo da semana** com temas e ganchos para vídeos curtos, Reels e Stories.
- **Controla as publis:** cada parceria com marca vai da conversa ao pagamento, com prazos e valores a receber.
- **Gera um media kit** com seus números, pronto para copiar e mandar para uma marca.
- **Mostra os resultados:** ganho do mês contra a meta, produtos que mais renderam, vendas por live e comissão por hora.
- **Divide tarefas da equipe** e tem um checklist de preparação para antes de entrar ao vivo.

| Live | Publis | Resultados | No celular |
|---|---|---|---|
| ![Live](docs/live-aovivo.png) | ![Publis](docs/publis.png) | ![Resultados](docs/resultados.png) | ![Celular](docs/celular.png) |

## Como usar

O passo a passo com prints de cada tela está no [manual de uso em PDF](docs/manual-palco-hub.pdf).


1. Abra a versão publicada no GitHub Pages, ou baixe o `index.html` e abra no navegador.
2. Na primeira visita o app carrega dados de exemplo. Quando quiser começar de verdade, toque em **Começar do zero**.
3. Em **Ajustes** (o botão ao lado de "Salvo aqui"), coloque o nome do seu hub, o seu @ e as pessoas da equipe.
4. Cadastre os produtos na aba **Produtos**, monte a fila e abra a aba **Live** na hora de entrar ao vivo.
5. No celular, use **Adicionar à tela inicial** para abrir como app, mesmo sem internet.

### Seus dados

- Tudo fica guardado no `localStorage` do navegador. Nada é enviado para nenhum servidor.
- Se você limpar os dados do site ou trocar de navegador, perde o que estava lá. Use **Baixar backup** de vez em quando e **Restaurar backup** para levar os dados a outro aparelho.
- **Baixar CSV** gera dois arquivos, as lives e as vendas por produto, para abrir no Excel ou no Google Sheets.
- Cada aparelho guarda os próprios dados. Se usar dois aparelhos na live, deixe só um deles contando as vendas.

## Tecnologia

- HTML, CSS e JavaScript puro, sem dependências. O `index.html` é montado por `build.py` a partir de `src/app.html`, `src/tema.css` e `src/dados.js`.
- Para mudar textos, roteiros ou dados de exemplo, edite `src/dados.js` e rode `python build.py`.
- Funciona offline como PWA (`manifest.webmanifest` e `sw.js`).
- Fonte Plus Jakarta Sans, do Google Fonts.

## Fotos de exemplo

As fotos dos produtos de exemplo são do [Unsplash](https://unsplash.com/license) e podem ser usadas de graça: [sérum](https://unsplash.com/photos/GjJZ5HBl2qQ), [luminária](https://unsplash.com/photos/at5-1nW3UCY), [camiseta](https://unsplash.com/photos/4rUYuwJ2vGw), [caneca](https://unsplash.com/photos/kPvefJza8Kg), [pincéis](https://unsplash.com/photos/PEttXYw9hi8) e [suporte](https://unsplash.com/photos/H65vLv6Wc7c). Os produtos, marcas e números são fictícios.

## Licença

[MIT](LICENSE). Use, copie e adapte à vontade.
