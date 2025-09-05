import anie from "./assets/characters/anie.webp";
import armin from "./assets/characters/armin.webp";
import bertholdt from "./assets/characters/Bertholdt.webp";
import bestial from "./assets/characters/bestial.webp";
import colossal from "./assets/characters/colossal.webp";
import eren from "./assets/characters/eren.webp";
import erwin from "./assets/characters/erwin.webp";
import floch from "./assets/characters/floch.webp";
import grisha from "./assets/characters/Grisha.webp";
import hange from "./assets/characters/hange.webp";
import historia from "./assets/characters/historia.webp";
import jean from "./assets/characters/Jean.webp";
import levi from "./assets/characters/levi.webp";
import mikasa from "./assets/characters/mikasa.webp";
import porco from "./assets/characters/porco.webp";
import reiner from "./assets/characters/Reiner.webp";
import sasha from "./assets/characters/sasha.webp";
import yelena from "./assets/characters/yelena.webp";
import ymir from "./assets/characters/ymir.webp";
import zeke from "./assets/characters/zeke.webp";

type Character = {
  name: string;
  image: string;
  description: string[];
};

export const characters: Character[] = [
  {
    name: "Annie Leonhart",
    image: anie,
    description: [
      "Annie é uma guerreira reservada e habilidosa, conhecida por sua técnica de luta impecável.",
      "Sua personalidade fria e distante esconde um forte senso de dever e lealdade.",
      "Como portadora do Titã Fêmea, ela desempenha um papel crucial nos conflitos da história."
    ]
  },
  {
    name: "Armin Arlert",
    image: armin,
    description: [
      "Armin é um estrategista brilhante, sempre analisando situações com calma e clareza.",
      "Apesar de sua aparência frágil, possui uma determinação inabalável para proteger seus amigos.",
      "Sua inteligência é essencial para o avanço do grupo ao longo da trama."
    ]
  },
  {
    name: "Bertholdt Hoover",
    image: bertholdt,
    description: [
      "Bertholdt é um jovem introspectivo e de fala mansa, mas carrega um grande fardo.",
      "Ele é o portador do Titã Colossal, um dos mais destrutivos da série.",
      "Sua luta interna entre missão e amizade o torna um personagem trágico."
    ]
  },
  {
    name: "Titã Bestial",
    image: bestial,
    description: [
      "O Titã Bestial é uma das formas mais únicas entre todos os titãs.",
      "Sua aparência imponente e habilidades arremessando objetos o tornam devastador em combate.",
      "Ele é símbolo da estratégia e do medo que os guerreiros levam ao campo de batalha."
    ]
  },
  {
    name: "Titã Colossal",
    image: colossal,
    description: [
      "O Titã Colossal se destaca por seu tamanho gigantesco e poder de destruição em massa.",
      "Sua habilidade de liberar calor intenso pode aniquilar exércitos inteiros em instantes.",
      "Sua aparição sempre representa catástrofe e mudança no curso da guerra."
    ]
  },
  {
    name: "Eren Yeager",
    image: eren,
    description: [
      "Eren começa como um jovem impulsivo, guiado por sua sede de liberdade.",
      "Com o tempo, ele se torna um personagem complexo, dividido entre idealismo e brutalidade.",
      "Sua jornada como portador do Titã de Ataque redefine o destino de todos ao seu redor."
    ]
  },
  {
    name: "Erwin Smith",
    image: erwin,
    description: [
      "Erwin é o comandante visionário do Corpo de Exploração, conhecido por sua liderança.",
      "Sua habilidade em inspirar soldados o torna essencial em batalhas cruciais.",
      "Mesmo diante do sacrifício, ele nunca abandona sua busca pela verdade."
    ]
  },
  {
    name: "Floch Forster",
    image: floch,
    description: [
      "Floch começa como um soldado comum, mas desenvolve um forte senso de propósito.",
      "Ele se torna um seguidor leal da visão de Eren, mesmo que isso divida opiniões.",
      "Sua determinação em lutar pelo que acredita o coloca como figura controversa."
    ]
  },
  {
    name: "Grisha Yeager",
    image: grisha,
    description: [
      "Grisha é um personagem marcado por segredos e escolhas drásticas.",
      "Como pai de Eren, suas ações moldam diretamente o futuro da humanidade.",
      "Ele carrega o peso de duas vidas: como médico dedicado e como portador de um titã."
    ]
  },
  {
    name: "Hange Zoë",
    image: hange,
    description: [
      "Hange é movida por curiosidade científica e fascínio pelos titãs.",
      "Sua energia e humor contrastam com os horrores do mundo em que vive.",
      "Como líder, prova ser inteligente, empática e incrivelmente corajosa."
    ]
  },
  {
    name: "Historia Reiss",
    image: historia,
    description: [
      "Historia é herdeira de uma linhagem real, mas cresceu sob identidade escondida.",
      "Sua bondade e compaixão conquistam respeito dentro do Corpo de Exploração.",
      "Com o tempo, ela assume seu papel como rainha, equilibrando poder e humanidade."
    ]
  },
  {
    name: "Jean Kirstein",
    image: jean,
    description: [
      "Jean começa como alguém pragmático e até egoísta, mas amadurece com o tempo.",
      "Ele se torna um líder confiável, equilibrando razão e emoção nas decisões.",
      "Sua humanidade o torna uma das vozes mais realistas do grupo."
    ]
  },
  {
    name: "Levi Ackerman",
    image: levi,
    description: [
      "Levi é considerado o soldado mais forte da humanidade, temido por inimigos e respeitado por aliados.",
      "Sua disciplina, frieza e habilidade em combate são incomparáveis.",
      "Apesar da dureza, demonstra profundos laços de lealdade e respeito pelos companheiros."
    ]
  },
  {
    name: "Mikasa Ackerman",
    image: mikasa,
    description: [
      "Mikasa é uma guerreira habilidosa, conhecida por sua força e agilidade.",
      "Sua lealdade incondicional a Eren guia muitas de suas escolhas.",
      "Ao mesmo tempo, é protetora e afetuosa com aqueles que ama."
    ]
  },
  {
    name: "Porco Galliard",
    image: porco,
    description: [
      "Porco é um guerreiro determinado, herdeiro do Titã Mandíbula.",
      "Sua personalidade é marcada pela coragem e pela competitividade.",
      "Ele busca provar seu valor em meio a batalhas intensas e lealdades testadas."
    ]
  },
  {
    name: "Reiner Braun",
    image: reiner,
    description: [
      "Reiner é um personagem dividido entre seu dever e seus sentimentos pessoais.",
      "Como portador do Titã Blindado, é um dos mais resistentes combatentes.",
      "Sua dualidade o torna uma figura trágica e complexa na narrativa."
    ]
  },
  {
    name: "Sasha Blouse",
    image: sasha,
    description: [
      "Sasha é lembrada por sua paixão por comida e sua natureza leve e divertida.",
      "Ao mesmo tempo, mostra enorme coragem em momentos de perigo.",
      "Seu carisma e simplicidade a tornam querida por todos ao seu redor."
    ]
  },
  {
    name: "Yelena",
    image: yelena,
    description: [
      "Yelena é uma seguidora fervorosa de Zeke e acredita em sua visão para o mundo.",
      "Ela é carismática e manipuladora, usando seu intelecto para convencer aliados.",
      "Seu papel como estrategista a coloca em situações decisivas da guerra."
    ]
  },
  {
    name: "Ymir",
    image: ymir,
    description: [
      "Ymir é uma personagem misteriosa, com passado marcado por sofrimento.",
      "Como portadora do Titã Mandíbula, carrega poder e independência.",
      "Sua relação com Historia revela seu lado mais humano e vulnerável."
    ]
  },
  {
    name: "Zeke Yeager",
    image: zeke,
    description: [
      "Zeke é conhecido por sua inteligência tática e frieza em combate.",
      "Ele é o portador do Titã Bestial, com habilidades únicas e devastadoras.",
      "Sua relação com Eren e suas verdadeiras intenções moldam os rumos da história."
    ]
  }
];
