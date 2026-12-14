/**
 * casos.ts — os 8 casos de dezembro/2026 do Vitrine Falsa.
 *
 * Todas as lojas, marcas, domínios e pessoas são FICTÍCIOS, criados para
 * treinar o olhar. Os golpes, porém, são os de verdade: anúncio
 * patrocinado que copia a vitrine de uma loja conhecida, desconto bom
 * demais, cartão que "dá erro" sempre e Pix que cai na conta de um
 * laranja. Contexto: o Natal de 2026 movimenta R$ 82,9 bilhões no
 * varejo (CNDL/SPC Brasil) e o Pix já responde por 51% dos pagamentos —
 * é exatamente aí que a loja falsa pesca.
 */

export type Veredito = 'golpe' | 'legitima';
export type Sinal = 'golpe' | 'ok';
export type Categoria =
  | 'dominio'
  | 'preco'
  | 'pagamento'
  | 'pix'
  | 'empresa'
  | 'avaliacoes'
  | 'pressao'
  | 'entrega';

export interface Pista {
  id: string;
  categoria: Categoria;
  /** O que aparece na vitrine, em uma frase. */
  rotulo: string;
  /** O que a inspeção revela (clique em "Inspecionar"). */
  detalhe: string;
  /** A verdade sobre esta pista. */
  sinal: Sinal;
  /** Explicação em linguagem simples, mostrada na revelação. */
  explicacao: string;
}

export interface Caso {
  id: string;
  titulo: string;
  produto: string;
  loja: string;
  dominio: string;
  anuncio: string;
  patrocinado: boolean;
  precoDe: string;
  precoPor: string;
  descontoPct: number;
  veredito: Veredito;
  /** Resumo da revelação, em linguagem simples. */
  resumo: string;
  pistas: Pista[];
}

export const ROTULO_CATEGORIA: Record<Categoria, string> = {
  dominio: 'Endereço do site',
  preco: 'Preço e desconto',
  pagamento: 'Forma de pagamento',
  pix: 'Quem recebe o Pix',
  empresa: 'Empresa por trás da loja',
  avaliacoes: 'Avaliações de clientes',
  pressao: 'Pressão para comprar já',
  entrega: 'Entrega e garantia',
};

export const CASOS: Caso[] = [
  {
    id: 'tenis-vetor',
    titulo: 'O tênis de corrida pela metade do preço',
    produto: 'Tênis Vetor AirFlow Pro — edição Natal',
    loja: 'Vetor Esporte Outlet',
    dominio: 'vetor-esporte-natal.com',
    anuncio: 'Anúncio no feed: "Outlet de Natal Vetor — até 78% OFF, só hoje!"',
    patrocinado: true,
    precoDe: 'R$ 899,90',
    precoPor: 'R$ 197,90',
    descontoPct: 78,
    veredito: 'golpe',
    resumo:
      'Loja falsa clássica de dezembro: copiou a vitrine da Vetor, comprou anúncio patrocinado para aparecer primeiro e só aceita Pix para a conta de uma pessoa física. Quem paga, nunca recebe o tênis — e o Pix, depois de enviado, quase nunca volta.',
    pistas: [
      {
        id: 'tenis-dominio', categoria: 'dominio', sinal: 'golpe',
        rotulo: 'Endereço: vetor-esporte-natal.com',
        detalhe: 'O site oficial da Vetor é vetor.com.br. Este endereço tem palavras a mais ("esporte-natal") e termina em .com, sem o .br da loja verdadeira.',
        explicacao: 'Golpista copia a vitrine, mas não consegue copiar o endereço. Antes de comprar, confira o endereço letra por letra — ou entre pelo site oficial que você já conhece, nunca pelo anúncio.',
      },
      {
        id: 'tenis-preco', categoria: 'preco', sinal: 'golpe',
        rotulo: 'De R$ 899,90 por R$ 197,90 (78% OFF)',
        detalhe: 'O mesmo tênis custa entre R$ 780 e R$ 920 em todas as outras lojas. Aqui está 78% mais barato que o preço de tabela.',
        explicacao: 'Desconto bom demais é a isca. Loja de verdade não vende prejuízo: se o preço está muito abaixo de todo o mercado, desconfie antes de comemorar.',
      },
      {
        id: 'tenis-cartao', categoria: 'pagamento', sinal: 'golpe',
        rotulo: 'Cartão de crédito "deu erro" 3 vezes',
        detalhe: 'Na tela de pagamento, o cartão sempre retorna "erro na operadora, tente Pix com 10% extra de desconto".',
        explicacao: 'O erro é de propósito: no cartão você poderia contestar a compra e recuperar o dinheiro. No Pix, o dinheiro sai na hora e a recuperação é muito mais difícil. Loja que empurra você para o Pix está fugindo da contestação.',
      },
      {
        id: 'tenis-pix', categoria: 'pix', sinal: 'golpe',
        rotulo: 'Pix para "J. C. M. — CPF ***.482.***-**"',
        detalhe: 'Na tela de confirmação do banco, quem recebe é uma pessoa física, não a loja. O nome não tem nada a ver com "Vetor".',
        explicacao: 'Este é o sinal mais importante: confira SEMPRE o nome de quem recebe o Pix antes de confirmar. Loja de verdade recebe no nome da empresa. Nome de pessoa desconhecida = conta laranja = golpe.',
      },
      {
        id: 'tenis-empresa', categoria: 'empresa', sinal: 'golpe',
        rotulo: 'Rodapé sem CNPJ, sem endereço, sem telefone',
        detalhe: 'O rodapé só diz "Vetor Esporte Outlet © 2026". Não há CNPJ, endereço físico nem canal de atendimento.',
        explicacao: 'Toda loja online no Brasil é obrigada a mostrar CNPJ, endereço e contato. Se não mostra, é porque não quer ser encontrada depois que o dinheiro cair.',
      },
    ],
  },
  {
    id: 'livraria-papel-prosa',
    titulo: 'A livraria do bairro com promoção de Natal',
    produto: 'Box "Crônicas do Brasil" — 4 volumes, capa dura',
    loja: 'Livraria Papel & Prosa',
    dominio: 'papeleprosa.com.br',
    anuncio: 'Você chegou pelo endereço que já conhecia, da compra do ano passado.',
    patrocinado: false,
    precoDe: 'R$ 239,90',
    precoPor: 'R$ 179,90',
    descontoPct: 25,
    veredito: 'legitima',
    resumo:
      'Loja legítima: endereço conhecido, desconto plausível, cartão funcionando, Pix no nome da empresa e CNPJ que confere. Nem toda promoção de Natal é golpe — o treino é separar uma coisa da outra.',
    pistas: [
      {
        id: 'livro-dominio', categoria: 'dominio', sinal: 'ok',
        rotulo: 'Endereço: papeleprosa.com.br',
        detalhe: 'É o mesmo endereço da sua compra do ano passado, registrado há 9 anos.',
        explicacao: 'Endereço antigo e conhecido é bom sinal. Golpe costuma usar endereço recém-criado, parecido com o da loja famosa.',
      },
      {
        id: 'livro-preco', categoria: 'preco', sinal: 'ok',
        rotulo: 'De R$ 239,90 por R$ 179,90 (25% OFF)',
        detalhe: 'Outras livrarias vendem o box entre R$ 189 e R$ 249. O desconto de Natal deixa o preço um pouco abaixo, sem absurdo.',
        explicacao: 'Desconto de 20–30% no Natal é normal. O alarme toca quando o preço foge muito do que todo o mercado cobra.',
      },
      {
        id: 'livro-pagamento', categoria: 'pagamento', sinal: 'ok',
        rotulo: 'Cartão em até 3x, boleto e Pix',
        detalhe: 'O cartão é aceito normalmente, com parcelamento. O Pix tem 5% de desconto, sem pressão.',
        explicacao: 'Loja que aceita cartão aceita ser contestada se algo der errado. Isso é sinal de quem pretende entregar.',
      },
      {
        id: 'livro-pix', categoria: 'pix', sinal: 'ok',
        rotulo: 'Pix para "Papel e Prosa Livraria LTDA"',
        detalhe: 'Na confirmação do banco, o recebedor é a própria livraria, com CNPJ.',
        explicacao: 'Recebedor do Pix igual ao nome da loja: é assim que tem que ser. Confira esse nome sempre, mesmo em loja conhecida.',
      },
      {
        id: 'livro-avaliacoes', categoria: 'avaliacoes', sinal: 'ok',
        rotulo: 'Avaliações com elogios e reclamações antigas',
        detalhe: 'Há avaliações de 2023, 2024 e 2025, incluindo duas reclamações de atraso que a loja respondeu publicamente.',
        explicacao: 'Avaliação de verdade tem história, tem crítica e tem resposta da loja. Só elogio perfeito e recente costuma ser inventado.',
      },
    ],
  },
  {
    id: 'celular-fonemax',
    titulo: 'O celular "em promoção relâmpago"',
    produto: 'Smartphone FoneMax Ultra 512 GB',
    loja: 'FoneMax Brasil Ofertas',
    dominio: 'fonemaxbrasil-ofertas.xyz',
    anuncio: 'Anúncio patrocinado: "Últimas unidades! FoneMax Ultra por R$ 1.499"',
    patrocinado: true,
    precoDe: 'R$ 3.999,00',
    precoPor: 'R$ 1.499,00',
    descontoPct: 63,
    veredito: 'golpe',
    resumo:
      'Golpe completo: endereço estranho (.xyz), preço impossível, contagem regressiva que reinicia, só Pix e recebedor pessoa física. O anúncio patrocinado só garante que muita gente veja — não garante que a loja exista.',
    pistas: [
      {
        id: 'fone-dominio', categoria: 'dominio', sinal: 'golpe',
        rotulo: 'Endereço termina em .xyz',
        detalhe: 'fonemaxbrasil-ofertas.xyz — a fabricante vende em fonemax.com.br. Endereços .xyz são baratos e muito usados em golpe.',
        explicacao: 'Anúncio patrocinado não é selo de confiança: qualquer um pode comprar anúncio, inclusive golpista. Confira o endereço, não a posição no feed.',
      },
      {
        id: 'fone-pressao', categoria: 'pressao', sinal: 'golpe',
        rotulo: '"Restam 3 unidades" + relógio de 09:59',
        detalhe: 'Ao atualizar a página, o relógio volta para 09:59 e o estoque continua "3 unidades". A urgência é encenada.',
        explicacao: 'Pressão para decidir sem pensar é ferramenta do golpe. Loja séria não precisa que você compre em 10 minutos sem conferir nada.',
      },
      {
        id: 'fone-pagamento', categoria: 'pagamento', sinal: 'golpe',
        rotulo: 'Só Pix — cartão "temporariamente indisponível"',
        detalhe: 'A única forma de pagamento é Pix à vista. Não há cartão nem boleto.',
        explicacao: 'Só Pix + preço bom demais = combinação clássica. Sem cartão, some a sua chance de contestar e recuperar o valor.',
      },
      {
        id: 'fone-pix', categoria: 'pix', sinal: 'golpe',
        rotulo: 'Pix para "M. A. S. — CPF ***.917.***-**"',
        detalhe: 'O recebedor é uma pessoa física sem relação com a marca do celular.',
        explicacao: 'Conta laranja: a pessoa empresta (ou vende) a conta para o golpista receber. Se o nome do recebedor não é o da loja, pare na hora.',
      },
      {
        id: 'fone-empresa', categoria: 'empresa', sinal: 'golpe',
        rotulo: 'Endereço da loja: "Av. Paulista, 1000 — sala 000"',
        detalhe: 'O endereço é genérico e a "sala 000" não existe. Não há CNPJ no site.',
        explicacao: 'Endereço inventado e CNPJ ausente mostram que ninguém quer ser localizado. Loja de verdade se identifica.',
      },
    ],
  },
  {
    id: 'brinquedo-brincakids',
    titulo: 'O brinquedo que seu filho pediu ao Papai Noel',
    produto: 'Robô Dançarino Turbo — brinquedo do momento',
    loja: 'BrincaKids Natal',
    dominio: 'brinca-kids-natal.com.br',
    anuncio: 'Anúncio patrocinado com a mesma foto e cores da loja BrincaKids conhecida.',
    patrocinado: true,
    precoDe: 'R$ 349,90',
    precoPor: 'R$ 129,90',
    descontoPct: 63,
    veredito: 'golpe',
    resumo:
      'Cópia caprichada da vitrine da BrincaKids: mesmas cores, mesma foto, selo de "loja verificada" desenhado na página. Mas o endereço é outro, as avaliações nasceram todas ontem e o Pix cai em outra empresa qualquer.',
    pistas: [
      {
        id: 'brinca-dominio', categoria: 'dominio', sinal: 'golpe',
        rotulo: 'Endereço: brinca-kids-natal.com.br',
        detalhe: 'A loja verdadeira é brincakids.com.br (tudo junto, sem "-natal"). Este endereço imita o nome com hífens e palavra da época.',
        explicacao: 'A vitrine se copia em minutos; o endereço, não. Compare o endereço com o oficial — hífen e palavra a mais são o disfarce mais comum.',
      },
      {
        id: 'brinca-avaliacoes', categoria: 'avaliacoes', sinal: 'golpe',
        rotulo: '412 avaliações, todas 5 estrelas, todas de ontem',
        detalhe: 'Nenhuma avaliação tem mais de 2 dias, nenhuma tem crítica e os textos se repetem com palavras trocadas.',
        explicacao: 'Avaliação inventada nasce em lote: mesma data, só elogio, texto parecido. Procure avaliações antigas e com reclamações respondidas.',
      },
      {
        id: 'brinca-empresa', categoria: 'empresa', sinal: 'golpe',
        rotulo: 'Selo "Loja Verificada" é só uma imagem',
        detalhe: 'Ao clicar no selo, nada acontece: é uma imagem colada na página, sem link para nenhuma certificadora.',
        explicacao: 'Selo de verdade leva ao site de quem certificou. Imagem colada qualquer golpista coloca. Clique no selo antes de confiar nele.',
      },
      {
        id: 'brinca-entrega', categoria: 'entrega', sinal: 'golpe',
        rotulo: 'Entrega em "até 45 dias úteis" (letra miúda)',
        detalhe: 'A promessa grande é "chega antes do Natal", mas o prazo escondido no rodapé é de 45 dias úteis — fevereiro.',
        explicacao: 'Prazo gigante escondido dá tempo para o golpista sumir com o dinheiro antes de você perceber que nada vem. Leia o prazo real, não o banner.',
      },
      {
        id: 'brinca-pix', categoria: 'pix', sinal: 'golpe',
        rotulo: 'Pix para "Distribuidora Horizonte ME"',
        detalhe: 'O recebedor é uma distribuidora sem relação com brinquedos nem com a BrincaKids.',
        explicacao: 'Recebedor diferente da loja = pare. Não importa se é pessoa ou empresa: se não é a loja onde você está comprando, não confirme o Pix.',
      },
    ],
  },
  {
    id: 'ceramica-serra',
    titulo: 'A cerâmica artesanal em queima de estoque',
    produto: 'Jogo de jantar artesanal — 12 peças pintadas à mão',
    loja: 'Cerâmica da Serra',
    dominio: 'ceramicadaserra.com.br',
    anuncio: 'Indicação de uma amiga que já comprou duas vezes.',
    patrocinado: false,
    precoDe: 'R$ 480,00',
    precoPor: 'R$ 288,00',
    descontoPct: 40,
    veredito: 'legitima',
    resumo:
      'Parece suspeita à primeira vista (loja pequena, 40% OFF), mas tudo confere: CNPJ ativo, endereço real, cartão funcionando, Pix no nome da loja e avaliações com anos de história. Desconto sozinho não condena ninguém — o conjunto é que decide.',
    pistas: [
      {
        id: 'ceramica-preco', categoria: 'preco', sinal: 'ok',
        rotulo: '40% OFF na queima de estoque',
        detalhe: 'A loja explica: são peças de uma coleção descontinuada, com estoque limitado e sem reposição. O preço cheio é o mesmo do ano todo.',
        explicacao: 'Desconto alto com motivo claro (coleção que acabou, peça de mostruário) pode ser legítimo. Desconfie do desconto sem explicação e muito abaixo do mercado.',
      },
      {
        id: 'ceramica-empresa', categoria: 'empresa', sinal: 'ok',
        rotulo: 'CNPJ, endereço e telefone no rodapé',
        detalhe: 'CNPJ ativo há 6 anos no nome da loja, endereço em cidade conhecida pela cerâmica e telefone que atende.',
        explicacao: 'Empresa identificável é o oposto do golpe. Você pode conferir o CNPJ gratuitamente no site da Receita antes de comprar.',
      },
      {
        id: 'ceramica-pagamento', categoria: 'pagamento', sinal: 'ok',
        rotulo: 'Cartão em até 4x sem juros',
        detalhe: 'O cartão passa normalmente. O Pix é opção, com o mesmo preço do cartão à vista.',
        explicacao: 'Quem aceita cartão aceita contestação. Loja pequena e honesta não tem medo disso.',
      },
      {
        id: 'ceramica-pix', categoria: 'pix', sinal: 'ok',
        rotulo: 'Pix para "Cerâmica da Serra Artesanato LTDA"',
        detalhe: 'Recebedor é a própria loja, com o mesmo CNPJ do rodapé.',
        explicacao: 'Nome do recebedor = nome da loja = CNPJ do rodapé. Essa triangulação é o que você quer ver antes de confirmar qualquer Pix.',
      },
      {
        id: 'ceramica-avaliacoes', categoria: 'avaliacoes', sinal: 'ok',
        rotulo: 'Avaliações desde 2021, média 4,7',
        detalhe: 'Há elogios, uma peça que chegou trincada (trocada, segundo a cliente) e fotos reais de compradores.',
        explicacao: 'Histórico longo com imperfeições é sinal de loja real. Perfeição recente e em massa é que costuma ser encenação.',
      },
    ],
  },
  {
    id: 'perfume-beleza',
    titulo: 'O perfume importado com "desconto de funcionário"',
    produto: 'Perfume importado 100 ml — frasco lacrado',
    loja: 'Beleza Pura Outlet',
    dominio: 'belezapura-outlet.com',
    anuncio: 'Mensagem encaminhada no grupo da família: "link de funcionário, metade do preço!"',
    patrocinado: false,
    precoDe: 'R$ 729,00',
    precoPor: 'R$ 289,00',
    descontoPct: 60,
    veredito: 'golpe',
    resumo:
      'O link que circula no grupo da família é o golpe mais eficiente de dezembro: vem com a confiança de quem encaminhou. Endereço imitando a loja, cartão que sempre falha, Pix para pessoa física e nenhum canal de atendimento.',
    pistas: [
      {
        id: 'perfume-dominio', categoria: 'dominio', sinal: 'golpe',
        rotulo: 'Endereço: belezapura-outlet.com',
        detalhe: 'A loja verdadeira é belezapura.com.br. O "-outlet" e a falta do .br entregam a imitação.',
        explicacao: 'Link encaminhado não é link verificado: quem mandou também pode ter caído. Confira o endereço como se fosse a primeira vez.',
      },
      {
        id: 'perfume-cartao', categoria: 'pagamento', sinal: 'golpe',
        rotulo: 'Cartão "recusado pela operadora" sempre',
        detalhe: 'Três cartões diferentes, três recusas idênticas — e a tela sugere Pix com mais 15% de desconto.',
        explicacao: 'Recusa repetida com empurrão para o Pix é roteiro de golpe. O objetivo é tirar você do pagamento que dá para contestar.',
      },
      {
        id: 'perfume-pix', categoria: 'pix', sinal: 'golpe',
        rotulo: 'Pix para "R. T. L. — CPF ***.203.***-**"',
        detalhe: 'Recebedor pessoa física, sem relação com a loja de cosméticos.',
        explicacao: 'De novo ele: o nome do recebedor. É a conferência de 5 segundos que evita o prejuízo inteiro.',
      },
      {
        id: 'perfume-empresa', categoria: 'empresa', sinal: 'golpe',
        rotulo: 'Sem SAC, sem e-mail, só um formulário',
        detalhe: 'Não há telefone, e-mail nem endereço. O formulário de contato não retorna nada.',
        explicacao: 'Sem canal de atendimento, não há para quem reclamar depois. Loja de verdade quer ser encontrada — antes e depois da compra.',
      },
      {
        id: 'perfume-preco', categoria: 'preco', sinal: 'ok',
        rotulo: 'Frete grátis acima de R$ 199',
        detalhe: 'A política de frete é comum e plausível para o varejo de cosméticos.',
        explicacao: 'Nem tudo numa loja falsa parece falso: ela mistura detalhes normais para parecer real. Por isso o veredito vem do conjunto, não de uma pista só.',
      },
    ],
  },
  {
    id: 'tv-grande',
    titulo: 'A TV de 55 polegadas para a final de ano',
    produto: 'Smart TV 55" 4K — modelo 2026',
    loja: 'MegaEletro Ofertas',
    dominio: 'megaeletro-ofertas.com.br',
    anuncio: 'Anúncio patrocinado no topo da busca: "TV 55 4K por R$ 1.399 — só no Pix"',
    patrocinado: true,
    precoDe: 'R$ 3.899,00',
    precoPor: 'R$ 1.399,00',
    descontoPct: 64,
    veredito: 'golpe',
    resumo:
      'Aparecer no topo da busca não significa ser a loja verdadeira — significa que alguém pagou pelo anúncio. Endereço criado há poucos dias, preço impossível, garantia "vitalícia" e Pix para laranja fecham o retrato.',
    pistas: [
      {
        id: 'tv-dominio', categoria: 'dominio', sinal: 'golpe',
        rotulo: 'Endereço criado há 6 dias',
        detalhe: 'A consulta pública do domínio mostra registro em 08/12/2026. A MegaEletro verdadeira vende há anos em megaeletro.com.br.',
        explicacao: 'Loja falsa nasce em dezembro e morre em janeiro. Endereço recém-criado vendendo caro e barato demais é alerta máximo. Dá para consultar a idade de qualquer domínio gratuitamente.',
      },
      {
        id: 'tv-preco', categoria: 'preco', sinal: 'golpe',
        rotulo: 'TV 4K de R$ 3.899 por R$ 1.399',
        detalhe: 'Nenhuma loja do país vende esse modelo abaixo de R$ 3.400. O "desconto" é maior que o lucro de qualquer varejista.',
        explicacao: 'Compare com o mercado: se só uma loja tem o preço milagroso, o milagre é a isca.',
      },
      {
        id: 'tv-entrega', categoria: 'entrega', sinal: 'golpe',
        rotulo: '"Garantia vitalícia" e troca sem perguntas',
        detalhe: 'A garantia prometida é maior que a da própria fabricante (1 ano) — e não há documento nenhum explicando como acionar.',
        explicacao: 'Promessa boa demais também é isca. Garantia de verdade tem prazo, documento e canal para acionar.',
      },
      {
        id: 'tv-pagamento', categoria: 'pagamento', sinal: 'golpe',
        rotulo: '"Só no Pix" escrito no próprio anúncio',
        detalhe: 'Não aceita cartão nem boleto. O Pix à vista é a única porta.',
        explicacao: 'Quando o anúncio já anuncia "só no Pix", ele está anunciando o golpe. Compra grande sem cartão é risco que loja séria não impõe.',
      },
      {
        id: 'tv-pix', categoria: 'pix', sinal: 'golpe',
        rotulo: 'Pix para "F. G. P. — CPF ***.655.***-**"',
        detalhe: 'Recebedor pessoa física para uma compra de R$ 1.399 numa "loja" de eletrodomésticos.',
        explicacao: 'Valor alto + recebedor pessoa física = pare. Nenhuma loja de eletro recebe TV no CPF de um desconhecido.',
      },
    ],
  },
  {
    id: 'cesta-natal',
    titulo: 'A cesta de Natal do "mercado"',
    produto: 'Cesta de Natal Premium — 32 itens',
    loja: 'Mercado Bom Preço Natal',
    dominio: 'bompreco-natal2026.com',
    anuncio: 'Anúncio patrocinado: "Cesta Premium de R$ 499 por R$ 149 — entregue na sua casa"',
    patrocinado: true,
    precoDe: 'R$ 499,00',
    precoPor: 'R$ 149,00',
    descontoPct: 70,
    veredito: 'golpe',
    resumo:
      'A cópia usa o nome de um mercado conhecido, mas o CNPJ do rodapé é de uma padaria de outra cidade e o Pix cai para pessoa física. CNPJ copiado de empresa real é truque comum: ele "confere" na consulta rápida, mas não é da loja.',
    pistas: [
      {
        id: 'cesta-dominio', categoria: 'dominio', sinal: 'golpe',
        rotulo: 'Endereço: bompreco-natal2026.com',
        detalhe: 'O mercado verdadeiro é mercadobompreco.com.br. Este endereço junta o nome com "natal2026" — feito para durar um mês.',
        explicacao: 'Endereço com nome da época ("natal2026", "blackfriday") é descartável por desenho: nasce para a temporada e some com o dinheiro.',
      },
      {
        id: 'cesta-empresa', categoria: 'empresa', sinal: 'golpe',
        rotulo: 'CNPJ do rodapé é de uma padaria',
        detalhe: 'Consultando o CNPJ, a empresa é uma padaria de bairro em outra cidade, sem relação com mercado nem com cestas.',
        explicacao: 'CNPJ presente não basta: ele precisa ser da loja. Golpista copia CNPJ de empresa real para passar na conferência rápida. Confira nome e atividade, não só o número.',
      },
      {
        id: 'cesta-pressao', categoria: 'pressao', sinal: 'golpe',
        rotulo: 'Contagem regressiva de 14:59 na tela',
        detalhe: 'O relógio reinicia a cada visita. Junto, avisos de "Maria de SP acabou de comprar" surgem a cada poucos segundos.',
        explicacao: 'Urgência fabricada + prova social fabricada: os dois truques servem para você pagar antes de pensar. Respire e confira.',
      },
      {
        id: 'cesta-pix', categoria: 'pix', sinal: 'golpe',
        rotulo: 'Pix para "A. B. C. — CPF ***.118.***-**"',
        detalhe: 'O recebedor não é o mercado, não é a padaria do CNPJ: é uma pessoa física desconhecida.',
        explicacao: 'Três nomes diferentes (loja, CNPJ, recebedor) é a assinatura do golpe. Numa compra legítima, os três são a mesma empresa.',
      },
      {
        id: 'cesta-preco', categoria: 'preco', sinal: 'golpe',
        rotulo: 'Cesta de 32 itens por R$ 149 (70% OFF)',
        detalhe: 'Só o panetone e o vinho da foto já custam mais que R$ 149 no mercado. A conta não fecha.',
        explicacao: 'Some os itens: se o conteúdo vale mais que o preço cobrado, alguém está pagando a diferença — e esse alguém é a próxima vítima.',
      },
    ],
  },
];

export interface SinalGuia {
  categoria: Categoria;
  titulo: string;
  comoConferir: string;
  frase: string;
}

export const GUIA_SINAIS: SinalGuia[] = [
  {
    categoria: 'dominio',
    titulo: 'Confira o endereço, não a vitrine',
    comoConferir:
      'Compare o endereço com o site oficial que você já conhece. Hífen, palavra a mais ("-natal", "-outlet", "-ofertas") ou final estranho (.xyz) são o disfarce. Na dúvida, digite você mesmo o endereço oficial em vez de clicar no anúncio.',
    frase: 'A vitrine se copia em minutos. O endereço, não.',
  },
  {
    categoria: 'preco',
    titulo: 'Desconto bom demais é isca',
    comoConferir:
      'Compare o preço com outras lojas. Promoção de Natal de verdade gira em torno de 20–40%. Preço muito abaixo de todo o mercado, sem motivo claro, é o anzol — não a oportunidade.',
    frase: 'Se só uma loja tem o preço milagroso, o milagre é a isca.',
  },
  {
    categoria: 'pagamento',
    titulo: 'Cartão que "dá erro" é roteiro',
    comoConferir:
      'Se o cartão falha sempre e a tela empurra para o Pix com desconto extra, pare. No cartão dá para contestar e recuperar; no Pix, o dinheiro sai na hora.',
    frase: 'Loja que foge do cartão está fugindo da contestação.',
  },
  {
    categoria: 'pix',
    titulo: 'O nome de quem recebe o Pix decide',
    comoConferir:
      'Antes de confirmar, leia o nome do recebedor na tela do banco. Tem que ser a loja (empresa, com CNPJ). Nome de pessoa desconhecida ou empresa sem relação = conta laranja = não confirme.',
    frase: 'Cinco segundos conferindo o recebedor evitam o prejuízo inteiro.',
  },
  {
    categoria: 'empresa',
    titulo: 'Empresa de verdade se identifica',
    comoConferir:
      'Procure CNPJ, endereço e contato no rodapé — e confira se o CNPJ é mesmo da loja (nome e atividade) na consulta gratuita da Receita. CNPJ copiado de outra empresa é truque comum.',
    frase: 'Quem não quer ser encontrado depois não entrega antes.',
  },
  {
    categoria: 'avaliacoes',
    titulo: 'Avaliação perfeita e recente é encenação',
    comoConferir:
      'Procure avaliações antigas, com críticas e respostas da loja. Centenas de 5 estrelas nascidas ontem, com textos parecidos, foram inventadas em lote.',
    frase: 'Loja real tem história e imperfeição. Perfeição em massa é teatro.',
  },
  {
    categoria: 'pressao',
    titulo: 'Urgência fabricada é ferramenta do golpe',
    comoConferir:
      'Relógio que reinicia, "restam 3 unidades", "fulano acabou de comprar": tudo para você pagar sem conferir. Atualize a página — se o relógio volta, é encenação.',
    frase: 'Loja séria não precisa que você compre sem pensar.',
  },
  {
    categoria: 'entrega',
    titulo: 'Leia o prazo real, não o banner',
    comoConferir:
      'Confira prazo de entrega, garantia e troca nas letras miúdas. "Chega antes do Natal" no banner com 45 dias úteis no rodapé é a confissão escondida.',
    frase: 'Prazo gigante escondido dá tempo para o golpista sumir.',
  },
];

export const FONTES: { titulo: string; detalhe: string }[] = [
  {
    titulo: 'CNDL / SPC Brasil — Natal 2026',
    detalhe:
      'Projeção de R$ 82,9 bilhões em vendas no Natal de 2026, com o Pix como meio de pagamento de 51% dos consumidores. É esse volume — e essa pressa — que a loja falsa explora. (Análise de mercado do programa, 12/12/2026.)',
  },
  {
    titulo: 'Banco Central — segurança no Pix',
    detalhe:
      'Orientações oficiais: confira sempre os dados de quem recebe antes de confirmar; o Pix é instantâneo e a devolução depende de mecanismos específicos (MED), sem garantia de recuperação.',
  },
  {
    titulo: 'Febraban — dicas contra golpes em compras online',
    detalhe:
      'Desconfie de preços muito abaixo do mercado, confira o endereço do site, evite links recebidos por mensagem e prefira meios de pagamento que permitam contestação.',
  },
  {
    titulo: 'Procon-SP — lista "Evite esses sites"',
    detalhe:
      'Relação pública de sites de comércio eletrônico que devem ser evitados por reclamações de consumidores — consulta gratuita antes de comprar em loja desconhecida.',
  },
  {
    titulo: 'Receita Federal — consulta de CNPJ',
    detalhe:
      'Consulta gratuita e pública para confirmar se o CNPJ do rodapé pertence mesmo à loja (nome empresarial e atividade econômica).',
  },
];

export function casoPorId(id: unknown): Caso | null {
  if (typeof id !== 'string') return null;
  return CASOS.find((c) => c.id === id) ?? null;
}
