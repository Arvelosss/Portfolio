# Portfólio Igor Arvelos — "Sala de Controle"

Site 100% estático. Sem build, sem dependências: é só publicar esta pasta.

## Estrutura
```
index.html            página inicial (PT)
en/index.html         página inicial (EN)
cases/*.html          5 estudos de caso (PT)
en/cases/*.html       5 estudos de caso (EN)
404.html              página de erro
css/ js/ assets/      estilos, script (~4KB), fontes subsetadas, imagens WebP, og.png
favicon.svg robots.txt
```

## Publicar
Qualquer hospedagem estática funciona:
- **Netlify / Vercel / Cloudflare Pages** — arraste a pasta ou aponte o repositório (sem comando de build; diretório de saída = raiz).
- **GitHub Pages** — suba o conteúdo desta pasta na branch de publicação.

O `404.html` na raiz é reconhecido automaticamente por GitHub Pages e Cloudflare; no Netlify ele já é o padrão; no Vercel, adicione rewrite se quiser.

## Ao definir o domínio (recomendado)
1. Em cada página, adicionar `<link rel="canonical">` e pares `hreflang` PT/EN com URLs **absolutas** (não incluí porque o domínio ainda não existe — com URL relativa o hreflang é inválido).
2. Trocar `og:image` para URL absoluta (`https://seudominio/assets/og.png`) — redes sociais exigem caminho absoluto.

## Pendências suas
- **WhatsApp**: o link herdado do site antigo é `wa.me/55349928597221` (14 dígitos — um a mais que o padrão BR). Confirme o número antes de publicar.
- **CV**: o site antigo tinha um PDF de currículo que não era linkado em lugar nenhum. Se quiser um botão "Baixar CV", coloque o PDF em `assets/` e adicione o link na seção de contato.

## Editar conteúdo
Os textos estão direto no HTML (sem JavaScript de renderização — proposital, por SEO e performance). Cada alteração precisa ser feita na página PT e na EN correspondente.
