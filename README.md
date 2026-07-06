# G-CEC — Site Institucional

Site institucional da **G-CEC Consultoria** (Aracaju-SE): consultoria empresarial com
metodologias ágeis, auditoria de laboratórios (ISO/IEC 17025 / INMETRO) e pesquisa e ensino.

Construído com **HTML5 semântico, CSS3 e JavaScript vanilla (ES6+)** — sem frameworks,
sem bibliotecas e sem dependências externas. Abordagem **mobile-first**, com foco em
performance, SEO e acessibilidade (WCAG 2.1 AA).

---

## 📁 Estrutura de arquivos

```
Site/
├── index.html          # Página única com todas as seções
├── css/
│   └── style.css       # Estilos (mobile-first, custom properties, comentado)
├── js/
│   └── main.js         # Menu, validação de formulário e ano dinâmico
├── assets/
│   ├── logo.svg        # Logo (fundos claros)
│   ├── logo-branco.svg # Logo (fundos escuros — rodapé)
│   ├── favicon.svg     # Ícone do site
│   └── og-image.svg    # Fonte da imagem de compartilhamento (exportar p/ .jpg)
└── README.md
```

---

## 🚀 Como usar (local)

Por ser um site 100% estático, **basta abrir o `index.html`** no navegador.

Para reproduzir o ambiente de produção (e permitir que o mapa e os caminhos relativos
funcionem como no servidor), rode um servidor local simples:

```bash
# Opção 1 — Python 3
python -m http.server 8000

# Opção 2 — Node.js (npx)
npx serve .
```

Depois acesse: <http://localhost:8000>

> Não é necessário nenhum passo de *build*: não há dependências, empacotadores ou
> pré-processadores.

---

## 🌐 Deploy

Qualquer hospedagem de arquivos estáticos serve. Basta subir o conteúdo da pasta `Site/`.

- **Netlify / Vercel / Cloudflare Pages:** arraste a pasta ou conecte o repositório.
  Diretório de publicação: raiz do projeto. Comando de build: *nenhum*.
- **GitHub Pages:** envie os arquivos para o repositório e ative o Pages na branch principal.
- **Hospedagem tradicional (cPanel / FTP):** envie tudo para a pasta `public_html`.

### Checklist pós-deploy
- [ ] Servir **100% via HTTPS** (evita conteúdo misto — problema do site antigo).
- [ ] Gerar `assets/og-image.jpg` (1200×630) a partir de `assets/og-image.svg` e conferir
      as prévias no Facebook/WhatsApp/LinkedIn.
- [ ] Ativar compressão **gzip/brotli** e *cache* de assets estáticos no servidor.
- [ ] Confirmar o URL canônico em `index.html` (`<link rel="canonical">`).

---

## ✏️ Pontos a personalizar (marcados com `<!-- TODO -->`)

1. **Imagem Open Graph:** exportar `assets/og-image.svg` → `assets/og-image.jpg`.
2. **Logos de parceiros:** substituir os placeholders na seção "Parceiros e clientes".
3. **Depoimentos:** trocar os textos de exemplo por depoimentos reais.
4. **Imagens das notícias:** substituir os blocos coloridos por fotos reais
   (recomenda-se `<picture>`/`srcset` para responsividade).
5. **Redes sociais:** atualizar os `href` de Facebook, Instagram e YouTube no rodapé
   e no JSON-LD (`sameAs`) para as URLs oficiais.
6. **Fundador:** confirmar nome completo, cargo e bio, e substituir o avatar placeholder
   pela foto real (bloco `.fundador` em "Quem Somos").
7. **Formulário:** o `js/main.js` valida os campos no navegador. Para receber os envios,
   integre a um back-end/serviço (endpoint próprio, Formspree, etc.) — ver o `TODO`
   no `submit`.

---

## 🎨 Identidade visual

Definida por *custom properties* em `css/style.css` (`:root`). Para mudar a paleta,
edite apenas as variáveis:

| Variável            | Cor        | Uso                          |
|---------------------|------------|------------------------------|
| `--cor-primaria`    | `#0B4F93`  | Azul institucional           |
| `--cor-primaria-escura` | `#073763` | Navy (header/rodapé)      |
| `--cor-acento`      | `#F5A623`  | Âmbar (CTAs, destaques)      |
| `--cor-whatsapp`    | `#25D366`  | Verde WhatsApp               |

Tipografia: **system fonts** (nenhuma requisição externa de fontes).

---

## ♿ Acessibilidade & SEO

- Um único `<h1>`, hierarquia correta de `h2`/`h3`.
- `<title>`, meta description, Open Graph e **JSON-LD (Schema.org `LocalBusiness`)**.
- Navegação por teclado, foco visível, `aria-label`/`aria-expanded` no menu, link
  "pular para o conteúdo".
- Contrastes de cor compatíveis com **WCAG 2.1 AA**; áreas de toque ≥ 44px.
- `prefers-reduced-motion` respeitado.

---

## 📄 Licença
Uso interno da G-CEC Consultoria.
