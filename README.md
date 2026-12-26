# Divino Grão • Belém
Para publicar esta cópia, siga [PUBLICAR.md](PUBLICAR.md). O destino configurado é a pasta docs da branch main. O QR mantém o endereço do GPT Sites.

Projeto independente para avaliar em mesa pelo QR. Abra docs/index.html ou execute `python3 -m http.server 3000 --directory docs` e visite http://localhost:3000. Sem build ou dependências de execução. A página check.html mostra o mesmo menu em 360, 390 e 430 px.

## Conteúdo consultado em 26/12/2026

[Cardápio público da cafeteria no PDV Legal](https://admin.pdvlegal.com.br/food/divino-grao-cafeteria). Fotografia estática de preços, sem sincronização. São 124 registros nos nove grupos originais. Em docs/menu.js, cada linha contém identificador (código original ou chave local x), nome, preço em centavos e complemento. Acentuação normalizada, ingredientes deslocados para a segunda linha e descrições redundantes suprimidas. O combo 902 preserva as quantidades da descrição. Para atualizar, comparar manualmente todos os grupos e preços na fonte e alterar as datas no HTML e JS. Não há horários ou guia completo de alergênicos na fonte.

O tema t-cafe da página pública usa marrom, creme e terracota. A paleta agora usa verde floresta nos controles e preços. O avatar original de @divinograo.pa é exibido junto ao nome da casa. A foto da água de coco vem do item 101 do cardápio. Fontes Fraunces e DM Sans via Fontsource, licenças OFL ao lado dos arquivos. Imagens WebP ilustrativas com GPT Imagens. Capa e cafés criados para a demonstração, sem garantia de louça, volume visual ou finalização. Cuscuz tratado a partir da referência do item 617 com autorização do solicitante. Evitamos atribuir fotos genéricas a receitas de composição incerta.

## Referências e decisões

- [Pret, Reino Unido](https://www.pret.co.uk/en-GB/our-menu) separa grupos de alimentos e bebidas, localização e alérgenos. Mantivemos um atalho ao conteúdo e informações da casa separadas da escolha.
- [McDonald's, Brasil](https://www.mcdonalds.com.br/cardapio) usa categorias curtas. No celular há uma faixa rolável e um índice com nomes completos para não depender do gesto lateral.
- [Starbucks, Japão](https://menu.starbucks.co.jp/4524785064577) explicita variantes e preços. Aqui tamanhos como 120 e 240 ml ficam visíveis com preços próprios.
- [Starbucks, EUA](https://www.starbucks.com/stores-and-ordering) apresenta diferentes fluxos de retirada no celular. Na mesa, a lista mostra quantidade, subtotal e total em reais e termina na conferência. Não existe checkout.
- [OpenAI, direção fotográfica](https://developers.openai.com/api/docs/guides/image-prompting). Luz lateral, fundo fosco, materiais e sombras naturais. Conferir texturas, cores e recipiente com a referência antes de qualquer uso comercial.

Busca global ignora acentos, aceita códigos e encontra ingredientes conhecidos. Botões de 44 px, foco visível, diálogo nativo com Escape, preços em texto, total local na aba via sessionStorage. O aplicativo não envia dados, não usa analytics e não registra pedidos. O link para a fonte só abre por ação do visitante.

## Roteiro de validação

Testar teclado, categorias e busca por cafe expresso. Duas unidades do 201 mais uma do 202 somam R$ 28,00. Recarregar a aba, reduzir até zero, verificar estado vazio e buscar xyzxyz. Conferir saída do diálogo com Escape e comparar larguras em check.html.

## Visual e acessibilidade

A capa é uma interpretação do ambiente de mata e água do [Parque do Utinga](https://ideflorbio.pa.gov.br/parque-estadual-do-utinga-camillo-vianna/), sem atribuir a cena a um ponto real. O [CATAS](https://www.catas.ar/carta/) inspirou os atalhos por categoria. O [Aromas](https://aromascafe.cc/) situa a casa no bairro logo no início. Ambos ficam em Palermo, Buenos Aires.

Por padrão a aparência segue prefers-color-scheme. Escolha claro ou escuro no ícone de círculo dividido. O navegador guarda apenas a preferência de tema em localStorage e a lista em sessionStorage. O toque tem resposta visual própria e o foco de teclado é preservado.

## Uso pelo responsável técnico

O código HTML, CSS e JavaScript deste projeto pode ser usado, copiado, modificado, integrado ao painel da cafeteria e redistribuído sem custo, inclusive comercialmente, sem obrigação de atribuição ou garantia. Esta permissão se aplica ao código original. As fontes têm licenças próprias. Marcas, informações e imagens de terceiros permanecem de seus titulares.

Para ligar o painel, gere docs/menu.js com dados validados no formato documentado acima. Antes de renderizar conteúdo externo, substitua a interpolação de texto em HTML por criação de elementos com textContent e atributos seguros. O exemplo atual usa dados fixos revisados. Atualize as datas e substitua o QR se trocar de domínio.

## Informações da casa e busca

Conferidos em 26/12/2026 no [perfil da Divino Grão](https://www.instagram.com/divinograo.pa/) o nome, a logo, o horário de quarta a segunda das 6h30 às 17h e o Recanto da Volta. O [Linktree](https://linktr.ee/divinograo.pa) não mostrou destinos adicionais. O endereço e telefone são do cardápio público. Exceções de feriado não informadas.

Para atualizar o catálogo, depois de alterar docs/menu.js e as datas, execute `node build.mjs` na raiz. A rotina atualiza a lista textual e os dados estruturados de Cafeteria e Menu. A lista permanece disponível em HTML mesmo sem JavaScript. O botão de abrir o resumo permite conferir os totais e não envia pedidos. A página de teste está fora do índice. Ao trocar de domínio, revise os URLs absolutos do HTML, build.mjs, sitemap.xml, robots.txt e QR.

Critérios de revisão incluem navegação por teclado e foco visível, contraste, textos sem imagens, diálogos e avisos para leitores de tela. Referências para manutenção incluem [WCAG 2.2](https://www.w3.org/TR/WCAG22/) e [Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/local-business).

A foto do arco de entrada é a miniatura da [publicação da Divino Grão no Recanto da Volta](https://www.instagram.com/divinograo.pa/reel/DbY_8bEN2-i/). O enquadramento CSS mostra a sinalização sem pessoas ou a interface do player.
