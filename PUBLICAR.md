# Publicar a cópia no GitHub Pages

Este pacote é independente do GPT Sites. A origem foi o commit público d6ab126fc9626b9a7c3d8cd39ad32789d9d08f9b da Divino Grão. O QR permanece apontando para https://divino-grao-demo.raphaelsr.chatgpt.site/ e as alterações nesta cópia não são sincronizadas com a outra publicação.

## Publicação pelo navegador

1. Na conta RaphaelSR, crie um repositório público novo chamado divino-grao-menu, vazio, sem README, licença ou gitignore iniciais. Se o nome já pertencer a outro projeto, não o altere.
2. Descompacte o ZIP e use o link de upload do novo repositório. Envie o conteúdo da pasta divino-grao-menu, preservando docs/index.html e todos os arquivos da pasta docs. Não envie apenas o ZIP. Faça o commit na branch main.
3. Em Settings → Pages, selecione Deploy from a branch, main e /docs. Clique em Save. Não há segredos, tokens ou workflow próprio para configurar.
4. Confira o resultado da implantação de Pages e abra o endereço mostrado pelo GitHub sem login. O caminho previsto, caso a conta não tenha domínio personalizado, é https://raphaelsr.github.io/divino-grao-menu/. Confirme o horário, a navegação em Bebidas e a abertura de check.html, sitemap.xml e qr.png.
5. Se o domínio ou o nome do projeto mudar, ajuste as referências absolutas em docs/index.html, docs/robots.txt, docs/sitemap.xml e build.mjs e rode node build.mjs. O robots.txt de uma subpasta não controla o domínio inteiro. Este pacote não modifica a raiz do domínio.

Documentação do GitHub em https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Verificação local

Execute python3 test_pages.py com o pacote Python playwright e o Chromium instalados. O teste serve a pasta docs em um servidor temporário de loopback sob /divino-grao-menu/. Não faz alterações na conta GitHub.

O uso e a redistribuição do código estão descritos no README. A permissão sobre o código não se estende à marca, fotografias, ilustrações ou fontes. Preserve as licenças das fontes em docs/dm.txt e docs/fraunces.txt.
