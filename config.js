/*
 * ESPAÇO BORA BORA · CONFIGURAÇÃO DO SITE (Nova Geração)
 * Manutenção: NEXO BY TECH
 *
 * Este arquivo é lido pelo navegador (botões, formulário, mapa) e pelo build
 * (links, metadados e dados estruturados). Edite apenas os valores entre aspas.
 * Depois de editar: rode `npm run build` em _ferramentas/ (ou edite direto em dist/config.js
 * — o navegador aplica o contato e as mensagens mesmo sem novo build).
 *
 * REGRAS COMERCIAIS (12 h, 50%, 150 convidados, buffet, decoração, som) só mudam
 * com autorização do proprietário.
 */
window.SITE_CONFIG = {
  nome: 'Espaço Bora Bora',

  // 'homologacao' = site NÃO indexável (noindex). Trocar para 'producao' somente após
  // autorização da Direção e com o domínio definitivo preenchido abaixo.
  ambiente: 'producao',
  // Domínio definitivo, sem barra no final. Ex.: 'https://www.espacoborabora.com.br'
  dominio: 'https://www.xn--boraboraespao-tgb.com.br', // www.boraboraespaço.com.br (registrado no NIC.br em 06/12/2026)
  // Decisão da Direção (06/12/2026, P-24, opção A): o principal passará a ser 'https://www.boraboraespaco.com.br'
  // quando o titular registrar o domínio sem ç. A troca é feita por _ferramentas/trocar-dominio-principal.mjs.

  // Imagem da prévia do link (WhatsApp/redes), gerada por og-imagem.mjs. Mudar o nome a cada nova versão da peça.
  imagemCompartilhamento: 'og-espaco-bora-bora-v2.jpg',

  // ÚNICO contato do Espaço Bora Bora — validado pela Direção em 06/12/2026 (P-01 resolvida).
  whatsapp: '5581985682613',
  whatsappExibicao: '(81) 98568-2613',
  telefoneInternacional: '+55 81 98568-2613',

  instagram: {
    url: 'https://www.instagram.com/espaco.borabora/',
    usuario: '@espaco.borabora'
  },

  endereco: {
    linha: 'Sítio Canoas, Nossa Senhora do Ó',
    cidade: 'Ipojuca',
    estado: 'PE',
    pais: 'BR'
  },

  mapa: {
    busca: 'Espaço Bora Bora, Sítio Canoas, Nossa Senhora do Ó, Ipojuca - PE',
    // Opcional: link de compartilhamento do Google Maps do ponto exato (pendência P-04).
    link: ''
  },

  // Regras confirmadas
  capacidadeMaxima: 150,
  diariaHoras: 12,
  sinalPercentual: 50,

  mensagens: {
    padrao: 'Olá! Vim pelo site do Espaço Bora Bora e gostaria de mais informações.',
    localizacao: 'Olá! Vim pelo site do Espaço Bora Bora e gostaria de receber a localização.',
    aviso: 'Estou ciente de que esta é apenas uma consulta e de que a reserva depende da confirmação da administração e do pagamento antecipado de 50% do valor total.'
  },

  formulario: {
    tiposEvento: ['Aniversário', 'Festa particular', 'Lazer em família', 'Confraternização', 'Outro evento'],
    periodos: ['A combinar', 'Começar pela manhã', 'Começar à tarde']
  },

  fusoHorario: 'America/Recife',

  /*
   * MENSURAÇÃO (desligada por padrão). Com os campos vazios, o site não carrega
   * nenhum script de terceiros nem mostra aviso de cookies. Preencha somente após
   * autorização e revisão da Política de Privacidade.
   */
  mensuracao: {
    ga4: '' // ex.: 'G-XXXXXXXXXX'
  },

  /*
   * VERIFICAÇÃO DE PROPRIEDADE nos buscadores (não carrega script nem cookie).
   * Preencha com: node verificacao-buscadores.mjs --google=CÓDIGO (em _ferramentas/).
   * google: conteúdo da "Tag HTML" do Google Search Console (vai só na página inicial).
   * googleArquivo: nome do "Arquivo HTML" (ex.: 'google1a2b3c4d5e6f7a8b.html'), se preferir esse método.
   * bing: código "msvalidate.01" do Bing Webmaster Tools (opcional; o Bing também importa do Search Console).
   * Não apague depois de verificado: sem o código, o buscador retira a verificação.
   */
  buscadores: {
    google: '',
    googleArquivo: '',
    bing: ''
  },

  // Crédito do desenvolvedor (não é contato do espaço)
  nexo: {
    nome: 'NEXO BY TECH',
    site: 'https://nexobytech.com.br'
  }
};
