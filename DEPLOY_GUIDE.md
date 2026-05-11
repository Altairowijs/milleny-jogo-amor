# 🚀 Guia de Deploy Permanente - Milleny Jogo de Amor

Este guia explica como fazer deploy do seu site interativo romântico para a internet de forma permanente.

## ⚡ Opção 1: Vercel (Recomendado - Mais Fácil)

### Passo 1: Criar conta no Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Clique em "Sign Up"
3. Escolha "Continue with GitHub" (ou outra opção)

### Passo 2: Fazer upload do projeto
1. Clique em "New Project"
2. Selecione "Import Git Repository"
3. Cole a URL do seu repositório GitHub
4. Clique em "Import"

### Passo 3: Configurar
1. Deixe as configurações padrão
2. Clique em "Deploy"
3. Pronto! Seu site estará online em minutos

### Resultado
- URL automática: `seu-projeto.vercel.app`
- Domínio personalizado: Configure nas configurações do Vercel
- HTTPS automático
- Deploy contínuo (atualiza automaticamente ao fazer push)

---

## 🎨 Opção 2: Netlify (Muito Fácil)

### Passo 1: Criar conta no Netlify
1. Acesse [netlify.com](https://netlify.com)
2. Clique em "Sign up"
3. Escolha "GitHub" (recomendado)

### Passo 2: Conectar repositório
1. Clique em "New site from Git"
2. Selecione "GitHub"
3. Escolha seu repositório
4. Clique em "Deploy site"

### Passo 3: Aguardar
- Netlify fará o deploy automaticamente
- Você receberá uma URL como: `seu-site-12345.netlify.app`

### Resultado
- Deploy automático a cada push
- HTTPS gratuito
- Domínio personalizado disponível
- Suporte a variáveis de ambiente

---

## 🐙 Opção 3: GitHub Pages (Gratuito)

### Passo 1: Criar repositório no GitHub
1. Acesse [github.com](https://github.com)
2. Clique em "New repository"
3. Nome: `milleny-jogo-amor`
4. Clique em "Create repository"

### Passo 2: Fazer push do projeto
```bash
cd /home/ubuntu/love-cinema-milleny
git init
git add .
git commit -m "Initial commit: Milleny - Jogo de Amor Digital"
git branch -M main
git remote add origin https://github.com/seu-usuario/milleny-jogo-amor.git
git push -u origin main
```

### Passo 3: Ativar GitHub Pages
1. Vá para as configurações do repositório
2. Procure por "Pages" no menu lateral
3. Em "Source", selecione "Deploy from a branch"
4. Escolha "main" e "/root"
5. Clique em "Save"

### Resultado
- URL: `https://seu-usuario.github.io/milleny-jogo-amor`
- Atualiza automaticamente com cada push
- Totalmente gratuito

---

## 🌐 Opção 4: Hospedagem Compartilhada (cPanel)

Se você já tem um servidor com cPanel:

### Passo 1: Acessar cPanel
1. Acesse seu cPanel (geralmente em `seu-dominio.com/cpanel`)
2. Faça login com suas credenciais

### Passo 2: Fazer upload dos arquivos
1. Abra o "File Manager"
2. Navegue até a pasta `public_html`
3. Faça upload de todos os arquivos do projeto:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `piano-music.mp3`
   - `milleny.png`
   - `casal.jpg`

### Passo 3: Acessar
- Seu site estará disponível em: `https://seu-dominio.com`

---

## 🔗 Opção 5: Usar Domínio Personalizado

Depois de fazer deploy em qualquer plataforma acima:

### No Vercel:
1. Vá para "Settings" → "Domains"
2. Clique em "Add Domain"
3. Digite seu domínio
4. Siga as instruções de DNS

### No Netlify:
1. Vá para "Site settings" → "Domain management"
2. Clique em "Add custom domain"
3. Digite seu domínio
4. Configure os registros DNS

### No GitHub Pages:
1. Vá para "Settings" → "Pages"
2. Em "Custom domain", digite seu domínio
3. Configure os registros DNS no seu registrador

---

## 📊 Comparação das Opções

| Plataforma | Custo | Facilidade | Domínio | HTTPS | Deploy Automático |
|---|---|---|---|---|---|
| **Vercel** | Gratuito | ⭐⭐⭐⭐⭐ | Sim | Sim | Sim |
| **Netlify** | Gratuito | ⭐⭐⭐⭐⭐ | Sim | Sim | Sim |
| **GitHub Pages** | Gratuito | ⭐⭐⭐⭐ | Sim | Sim | Sim |
| **Hospedagem Compartilhada** | Pago | ⭐⭐⭐ | Sim | Sim | Manual |

---

## ✅ Checklist Antes de Deploy

- [ ] Todas as fotos estão no projeto
- [ ] A música está funcionando
- [ ] O site funciona localmente
- [ ] Testou em mobile
- [ ] Verificou os textos
- [ ] Repositório Git criado
- [ ] Conta criada na plataforma de deploy
- [ ] Testou todos os 4 caminhos
- [ ] Testou o botão de música (play/pause)
- [ ] Testou o efeito final (chuva de corações)

---

## 🆘 Troubleshooting

### A música não toca
- Verifique se `piano-music.mp3` está no mesmo diretório
- Alguns navegadores bloqueiam autoplay - o usuário pode clicar para tocar

### As fotos não aparecem
- Verifique os nomes dos arquivos (case-sensitive)
- Certifique-se de que `milleny.png` e `casal.jpg` estão no projeto

### O site fica lento
- Comprima as imagens (use [tinypng.com](https://tinypng.com))
- Reduza o tamanho da música (use [mp3-compressor.com](https://mp3-compressor.com))

### HTTPS não funciona
- Espere 24-48 horas para propagação de DNS
- Verifique as configurações de DNS no seu registrador

### Animações travando
- Limpe o cache do navegador
- Teste em outro navegador

---

## 📞 Suporte

Se tiver dúvidas:
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **GitHub Pages**: [pages.github.com](https://pages.github.com)

---

## 💝 Próximos Passos

Depois do deploy:
1. Teste o site em diferentes dispositivos
2. Teste todos os 4 caminhos
3. Teste o controle de música
4. Compartilhe o link com a Milleny 💖
5. Aproveite o momento especial!

---

**Boa sorte! 🎬❤️**
