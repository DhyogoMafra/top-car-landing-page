# Top Car - Landing Page para Oficina Automotiva

Landing page responsiva criada para uma oficina automotiva fictícia chamada **Top Car**. O projeto foi desenvolvido como peça de portfólio, com foco em apresentação comercial, conversão por WhatsApp e experiência simples para o visitante.

![Imagem principal da landing page](./assets/images/oficina.jpg)

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Font Awesome
- Google Fonts

## Funcionalidades

- Layout responsivo para desktop, tablet e celular.
- Hero visual com imagem de fundo, overlay escuro e chamada para ação.
- Seção sobre a oficina com imagem e texto institucional.
- Cards de serviços clicáveis.
- Formulário de contato com validação.
- Máscara automática para telefone.
- Mensagens de erro por campo.
- Envio de mensagem pronta para WhatsApp.
- Botão flutuante de WhatsApp.
- Menu com destaque automático conforme a rolagem.
- Animações suaves de entrada nos elementos.
- Cards acessíveis por teclado usando `Enter` ou `Espaço`.

## Como visualizar

Abra o arquivo `index.html` diretamente no navegador.

Também é possível publicar o projeto no GitHub Pages, pois o `index.html` está na raiz do repositório.

## Configuração do WhatsApp

No arquivo `js/script.js`, altere a constante abaixo para o número real desejado:

```js
const WHATSAPP_NUMBER = "";
```

Use o formato internacional, sem espaços, parênteses ou hífen:

```js
const WHATSAPP_NUMBER = "5511999999999";
```

Enquanto o número estiver vazio, o site abre o WhatsApp com a mensagem pronta, mas sem destinatário fixo.

## Estrutura de pastas

```text
landing-page-oficina/
├── assets/
│   └── images/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── ALTERACOES.md
├── index.html
└── README.md
```

## Status

Projeto pronto para publicação como landing page estática e para uso em portfólio.
