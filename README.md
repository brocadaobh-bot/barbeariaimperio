# Barbearia Império — Site Institucional

Site completo e responsivo desenvolvido para a **Barbearia Império**, uma barbearia premium localizada em Ampére, PR. O projeto foi criado como demonstração prática de **HTML**, **CSS** e **JavaScript** para um trabalho acadêmico sobre padrões web e ferramentas no-code/low-code.

---

## Objetivo do Projeto

Demonstrar a construção de um site comercial profissional utilizando apenas tecnologias web fundamentais (HTML5, CSS3 e JavaScript), sem frameworks ou plataformas no-code/low-code. O site serve como referência de boas práticas em:

- Estrutura semântica de HTML
- Layout responsivo com Flexbox e CSS Grid
- Interatividade com JavaScript vanilla
- Acessibilidade web (WCAG)
- Integração com serviços externos (WhatsApp, Google Maps)

---

## Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura semântica, formulários, acessibilidade |
| **CSS3** | Estilização, Flexbox, Grid, animações, responsividade |
| **JavaScript (ES6+)** | Interatividade, validação, animações de scroll |
| **Google Fonts** | Tipografia (Cormorant Garamond + Inter) |
| **Unsplash** | Imagens de alta qualidade (barbearia e cortes) |
| **Google Maps** | Mapa incorporado com localização |
| **WhatsApp API** | Agendamento via link direto (`wa.me`) |

---

## Funcionalidades

### Layout e Design
- Design moderno com paleta preto e dourado (premium)
- Layout totalmente responsivo (desktop, tablet e mobile)
- Navbar fixa com efeito de sombra ao rolar
- Hero section com imagem de fundo em parallax
- Animações suaves de fade-in ao rolar a página

### Seções
- **Início (Hero)** — Apresentação com call-to-action para WhatsApp
- **Sobre** — História da barbearia com estatísticas
- **Serviços** — Grid de 6 serviços com preços
- **Galeria** — 3 cortes em destaque com efeito hover
- **Contato** — Formulário, informações e mapa do Google Maps

### Interatividade (JavaScript)
- Menu hambúrguer para dispositivos móveis
- Destaque do link ativo na navbar conforme a seção visível
- Botão "Voltar ao topo" com scroll suave
- Validação de formulário em tempo real
- Envio do formulário redireciona para WhatsApp com dados preenchidos
- Animações controladas por Intersection Observer (performance)

### Acessibilidade
- Link "Pular para o conteúdo" (skip link)
- Atributos ARIA em menus, formulários e botões
- Foco visível para navegação por teclado
- Textos alternativos em todas as imagens
- Respeito à preferência `prefers-reduced-motion`
- Labels associados a todos os campos do formulário

### Integrações
- **WhatsApp:** Botão flutuante + links de agendamento
- **Google Maps:** Mapa incorporado (Av. Rio Branco, 365 — Ampére, PR)
- **E-mail:** brocadaobh@gmail.com

---

## Estrutura de Arquivos

```
site-cursor/
├── index.html              # Estrutura HTML semântica
├── style.css               # Estilos CSS (Flexbox, Grid, responsivo)
├── script.js               # Interatividade JavaScript
├── images/galeria/         # Fotos da galeria (referência local)
│   └── corte-degrade.jpg
└── README.md               # Documentação do projeto
```

---

## Como Executar Localmente

### Opção 1: Abrir diretamente no navegador

1. Baixe ou clone os arquivos do projeto
2. Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge, Safari)

> **Nota:** Algumas funcionalidades (como imagens externas do Unsplash) requerem conexão com a internet.

### Opção 2: Servidor local com Live Server (VS Code / Cursor)

1. Instale a extensão **Live Server** no VS Code ou Cursor
2. Clique com o botão direito em `index.html`
3. Selecione **"Open with Live Server"**
4. O site abrirá em `http://localhost:5500`

### Opção 3: Servidor local com Python

```bash
# Python 3
python -m http.server 8000

# Acesse: http://localhost:8000
```

### Opção 4: Servidor local com Node.js

```bash
# Instale o pacote serve globalmente
npx serve .

# Acesse o endereço exibido no terminal
```

---

## Informações de Contato da Barbearia

| | |
|---|---|
| **Endereço** | Av. Rio Branco, 365 — Ampére, PR, CEP 85640-000 |
| **WhatsApp** | [(46) 99931-3442](https://wa.me/5546999313442?text=Olá!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.) |
| **E-mail** | brocadaobh@gmail.com |
| **Horário** | Seg a Sex: 9h–19h \| Sáb: 8h–17h |

---

## Licença

Projeto acadêmico — uso livre para fins educacionais.
