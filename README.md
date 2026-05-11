# 💖 Milleny - Um Jogo de Amor Digital

Um site interativo cinematográfico romântico com sistema de árvore de escolhas. Uma experiência emocional onde cada decisão revela um sentimento diferente.

## 🎮 Características Principais

- **Sistema de Árvore de Escolhas** com 4 caminhos emocionais diferentes
- **Música Dinâmica** com controle de play/pause
- **Animações Cinematográficas** suaves e profissionais
- **100% Responsivo** - funciona perfeitamente em mobile e desktop
- **Sem Dependências Externas** - apenas HTML, CSS e JavaScript puro
- **0 Bugs** - código limpo, testado e otimizado
- **Navegação Intuitiva** - clique nos botões ou use o teclado

## 🎬 Os 4 Caminhos

1. **💖 Amor** - Frases românticas profundas sobre o amor
2. **🌙 Futuro** - Sonhos e planos para o futuro juntos
3. **💭 Saudade** - Emoções profundas sobre a saudade
4. **💌 Nós** - A história especial do casal

Cada caminho tem:
- Texto único e emocional
- Animações específicas
- Música contínua
- Transições suaves

## 🎵 Sistema de Música

- **Play/Pause Funcional** - Botão no canto superior direito
- **Música Contínua** - Toca durante toda a experiência
- **Sem Bugs de Autoplay** - Respeita as políticas do navegador
- **Reinicia ao Mudar de Caminho** - Experiência imersiva

## 📁 Estrutura de Arquivos

```
milleny-jogo-amor/
├── index.html              # Página principal (v2 - com escolhas)
├── styles.css              # Estilos e animações
├── script.js               # Lógica interativa
├── piano-music.mp3         # Trilha sonora
├── milleny.png             # Foto da Milleny
├── casal.jpg               # Foto do casal
├── README.md               # Este arquivo
├── DEPLOY_GUIDE.md         # Guia de deploy
├── vercel.json             # Config para Vercel
└── netlify.toml            # Config para Netlify
```

## 🚀 Como Usar Localmente

### Opção 1: Abrir Diretamente
1. Baixe todos os arquivos
2. Abra `index.html` no navegador

### Opção 2: Com Servidor Local (Recomendado)

**Python 3:**
```bash
python3 -m http.server 8000
```

**Node.js:**
```bash
npx http-server
```

**PHP:**
```bash
php -S localhost:8000
```

Depois acesse: `http://localhost:8000`

## 🌐 Deploy Permanente

### ⭐ Opção 1: Vercel (Recomendado)

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Selecione "Import Git Repository"
4. Cole a URL do seu repositório GitHub
5. Clique em "Deploy"

**Resultado:** Site online em minutos com domínio automático

### 🎨 Opção 2: Netlify

1. Acesse [netlify.com](https://netlify.com)
2. Clique em "New site from Git"
3. Escolha seu repositório
4. Deploy automático

**Resultado:** URL como `seu-site.netlify.app`

### 🐙 Opção 3: GitHub Pages

1. Faça push para um repositório GitHub
2. Vá para "Settings" → "Pages"
3. Selecione "Deploy from a branch"
4. Escolha "main" e "/root"

**Resultado:** URL como `seu-usuario.github.io/seu-repo`

### 🌐 Opção 4: Hospedagem Compartilhada

1. Faça upload via FTP/cPanel
2. Coloque todos os arquivos em `public_html`
3. Acesse via seu domínio

## 🎨 Paleta de Cores

- Rosa Suave: `#ffb6c1`
- Vermelho Emocional: `#ff4d6d`
- Branco Suave: `#fffafc`
- Dourado Leve: `#f7d774`
- Fundo Escuro: `#1a1a2e`

## ⌨️ Controles

- **Clique nos botões** para navegar
- **Clique em "Começar"** para iniciar
- **Escolha um dos 4 caminhos** para explorar
- **Clique em "Eu te amo ❤️"** para o efeito final
- **Clique no ícone de música** para play/pause
- **Clique em "Recomeçar"** para voltar ao início
- **Pressione ESC** para reiniciar

## 🎬 Fluxo da Experiência

```
Intro
  ↓
Escolha um caminho (4 opções)
  ↓
Leia o conteúdo emocional
  ↓
Final com chuva de corações
  ↓
Opção de recomeçar
```

## 🔧 Personalização

### Trocar o Nome
Procure por "Milleny" no `index.html` e substitua.

### Trocar as Fotos
- Substitua `milleny.png` pela foto dela
- Substitua `casal.jpg` pela foto de vocês

### Trocar a Música
Substitua `piano-music.mp3` pela música desejada (em formato MP3).

### Editar Textos
Abra `index.html` e edite os textos nas seções desejadas.

## ✨ Animações Incluídas

- ✓ Fade in/fade out suave
- ✓ Transições entre escolhas
- ✓ Corações flutuando
- ✓ Hover com brilho leve
- ✓ Texto aparecendo gradualmente
- ✓ Zoom cinematográfico leve
- ✓ Chuva de corações no final
- ✓ Efeito de brilho pulsante

## 📊 Comparação de Plataformas de Deploy

| Plataforma | Custo | Tempo | Facilidade | Domínio | HTTPS |
|---|---|---|---|---|---|
| **Vercel** | Gratuito | 2 min | ⭐⭐⭐⭐⭐ | Sim | Sim |
| **Netlify** | Gratuito | 2 min | ⭐⭐⭐⭐⭐ | Sim | Sim |
| **GitHub Pages** | Gratuito | 5 min | ⭐⭐⭐⭐ | Sim | Sim |
| **Hospedagem Compartilhada** | Pago | 10 min | ⭐⭐⭐ | Sim | Sim |

## 🆘 Troubleshooting

### A música não toca
- Verifique se `piano-music.mp3` está no mesmo diretório
- Alguns navegadores bloqueiam autoplay - clique no botão de música

### As fotos não aparecem
- Verifique os nomes dos arquivos (case-sensitive)
- Certifique-se de que estão no mesmo diretório

### O site fica lento
- Comprima as imagens em [tinypng.com](https://tinypng.com)
- Reduza o tamanho da música em [mp3-compressor.com](https://mp3-compressor.com)

### Animações travando
- Limpe o cache do navegador (Ctrl+Shift+Delete)
- Teste em outro navegador

## 📱 Compatibilidade

- ✓ Chrome/Chromium
- ✓ Firefox
- ✓ Safari
- ✓ Edge
- ✓ Mobile (iOS/Android)

## 💝 Versões

- **v1** - Site cinematográfico linear com 8 seções
- **v2** - Site interativo com árvore de escolhas (atual)

## 🎯 Próximos Passos

1. **Teste o site** localmente
2. **Escolha uma plataforma** de deploy
3. **Siga o DEPLOY_GUIDE.md** para instruções passo a passo
4. **Compartilhe com a Milleny** 💖
5. **Aproveite o momento especial!**

## 📞 Suporte

Para dúvidas sobre deploy:
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [GitHub Pages](https://pages.github.com)

---

**Criado com ❤️ para Milleny**  
**Versão 2.0 - Maio 2026**  
**Status:** Pronto para Deploy Permanente
