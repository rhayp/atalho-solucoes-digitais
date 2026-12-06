# Atalho Soluções Digitais

Site de apresentação da **Atalho Soluções Digitais**: sites, automações e assistentes de IA para pequenas e médias empresas.

🔗 **Site no ar:** https://atalho-solucoes-digitais.netlify.app

## O que o site tem

- **Calculadora de desperdício**: a empresa informa horas, pessoas e custo da hora e vê quanto pode recuperar por mês com automação.
- **Serviços**: sites e landing pages, automação de processos, assistentes de IA e painéis de dados.
- **Exemplos por setor**: clínicas, lojas, restaurantes, serviços, indústria e imobiliárias.
- **Contato sem servidor**: o formulário monta a mensagem e o cliente envia pelo WhatsApp ou e-mail. Nenhum dado é guardado pelo site.
- Responsivo (celular e computador), modo escuro e foco em acessibilidade.

## LGPD e segurança

- O formulário só envia se a pessoa marcar que aceita a Política de Privacidade (`privacidade.html`)
- Sem cookies, sem rastreadores e sem banco de dados
- Fontes hospedadas no próprio site (o IP do visitante não vai para o Google)

## Tecnologias

- HTML, CSS e JavaScript puros, sem frameworks
- Hospedagem no Netlify, com cabeçalhos de segurança (`_headers`): Content-Security-Policy, HSTS, X-Frame-Options e outros
- SEO: `sitemap.xml`, `robots.txt`, metadados Open Graph

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Estrutura e textos da página |
| `style.css` | Visual |
| `app.js` | Calculadora, formulário e dados de contato (`CONFIG` no topo) |
| `privacidade.html` | Política de Privacidade (LGPD) |
| `fonts.css` e `.woff2` | Fontes hospedadas no próprio site |
| `_headers` | Cabeçalhos de segurança do Netlify |
| `robots.txt`, `sitemap.xml` | Ajuda o Google a encontrar o site |
