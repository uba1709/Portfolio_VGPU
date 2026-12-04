// Edit each card's topic, title, copy, details, and project link here.

export type CardTopic = 'C++' | 'React' | 'PHP' | 'HTML' | 'JS';

export const TOPIC_DOT: Record<CardTopic, string> = {
  'C++': 'bg-[#00599c]',
  React: 'bg-[#61dafb]',
  PHP: 'bg-[#777bb4]',
  HTML: 'bg-[#e34f26]',
  JS: 'bg-[#f7df1e]',
};

export interface CardData {
  readonly id: string;
  readonly topic: CardTopic;
  readonly title: string;
  readonly line: string;
  readonly detail: string;
  readonly link: string;
  readonly hue: number;
}

export const CARDS: readonly CardData[] = [
  {
    id: 'surface',
    topic: 'C++',
    title: 'System rezerwacji',
    line: 'Terminalowy system rezerwacji i manipulowania zasobami',
    detail: 'System Rezerwacji Zasobów (C++) – aplikacja konsolowa z podziałem na panel Administratora i Klienta. Umożliwia zarządzanie zasobami i ich cennikiem, przegląd użytkowników i harmonogramu oraz tworzenie i anulowanie rezerwacji z automatycznym obliczaniem kosztu w oparciu o czas trwania i liczbę miejsc. Zbudowana z wykorzystaniem klas, enum class, std::vector oraz obsługi znaczników czasu <ctime>.',
    link: 'https://github.com/uba1709/System-Rezerwacji',
    hue: 0,
  },

  {
    id: 'target',
    topic: 'PHP',
    title: 'Projekt PHP',
    line: 'Krótki opis aplikacji lub rozwiązania backendowego.',
    detail: 'Opisz problem, który rozwiązuje projekt, jego funkcje i swój wkład.',
    link: '',
    hue: 0.5,
  },
  
  {
    id: 'layout',
    topic: 'JS',
    title: 'Projekt JavaScript',
    line: 'W budowie',
    detail: '...',
    link: '',
    hue: 1,
  },
  {
    id: 'presence',
    topic: 'PHP',
    title: 'Magazyn sklepu',
    line: 'Krótki opis aplikacji i jej przeznaczenia.',
    detail: 'Opisz funkcje aplikacji, użyte technologie i swój wkład w projekt.',
    link: '',
    hue: 0.5,
  },
];

export const CARD_BY_ID: ReadonlyMap<string, CardData> = new Map(CARDS.map((card) => [card.id, card]));
