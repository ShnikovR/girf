# Carta de Amor Gótica ❤️

Site romântico com estética gótica elegante — noite estrelada, rosas negras, papel antigo e carinho sincero.

## Estrutura

```
/
├── index.html
├── style.css
├── script.js
├── images/
│   ├── foto1.jpeg … foto10.jpeg      (galeria)
│   └── qualities/
│       ├── sorriso.jpeg
│       ├── olhar.jpeg
│       ├── risada.jpeg
│       ├── carinho.jpeg
│       ├── jeito.jpeg
│       ├── abraco.jpeg
│       ├── beleza.jpeg
│       └── coracao.jpeg
└── music/
    └── musica.mp3
```

## Personalização rápida

1. **Data do relacionamento** — em `script.js`:
   ```js
   const startDate = new Date(2023, 0, 15); // ano, mês (0=jan), dia
   ```

2. **Música** — coloque o MP3 em `/music/musica.mp3`
   O botão 🎵 nunca inicia sozinho.

3. **Galeria** — `/images/foto1.jpeg` até `foto10.jpeg`

4. **Qualidades (modal)** — `/images/qualities/` com os nomes acima
   Textos e títulos estão nos `data-*` de cada card no `index.html`.

5. **Assinatura** — "Filipe" no envelope em `index.html`.

## Seções

- Hero · Carta (máquina de escrever) · Timeline
- **As coisas que mais amo em você** (destaque com modais)
- Galeria polaroid · Motivos · Contador · Envelope · Final

## Visual

Paleta: preto, cinza escuro, vinho, roxo, vermelho escuro.
Fontes: Cinzel + Cormorant Garamond (títulos), Poppins (texto).
Efeitos: estrelas, névoa, partículas, rosas nos cantos, cursor com corações/pétalas, glassmorphism, polaroid, papel antigo.

Abra `index.html` no navegador. Em alguns browsers a música local exige um servidor simples (`npx serve`).
"# girf" 
