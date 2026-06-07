export type TeamDeck = {
	name: string,
	color: string,
	background: string,
	image: string,
	title: string,
	teamup: string,
	champions: CardData[]
};

export type CardData = {
	id: number,
	name: string,
	reflex: number,
	power: number,
	bleed: number,
	shield: number,
	evade: number,
	description: string,
	image: string
};

export type GameBoardCards = {
	player: CardData | null,
	left: CardData | null,
	center: CardData | null,
	right: CardData | null
};

export type GameBoardDecks = {
	player: CardData[],
	left: CardData[],
	center: CardData[],
	right: CardData []
};

export type GameBoardHealths = {
	player: number,
	left: number,
	center: number,
	right: number
};

export type GameBoardNames = {
	player: string,
	left: string,
	center: string,
	right: string
};

export type Turn = keyof GameBoardCards;

export type CardProps = {
	card: CardData,
	onClick?: () => void,
	selected?: boolean,
	playerHand?: boolean,
	clickable?: boolean,
	playedCard?: boolean,
	inspected?: boolean,
	onContextMenu?: (e: React.MouseEvent) => void
};

export type TargetProps = {
	TargetID: string,
    TargetCard: CardData | null,
	TargetHealth: number,
	isSelectable: boolean,
	isSelected: boolean,
	setSelectedTarget: () => void,
	setInspectedCard: (card: CardData) => void
};

export type SingleDieProps = {
  value: number,
  rollType?: string,
  rolling: boolean
};

export type DiceProps = {
  numDice?: number,
  rollType: string,
  rolled: boolean,
  rollable?: boolean,
  setGameState: () => void,
  setResult: (result: number) => void
};

export type BleedDieProps = {
  maxBleed?: number,
  rollType: string,
  rolled: boolean,
  rollable?: boolean,
  setGameState: () => void,
  setResult: (result: number) => void
};

export type TeamRevealModalProps = {
	showModal: boolean,
	decks: GameBoardDecks,
	names: GameBoardNames,
	beginGame: () => void
};

export type DeckSelectModalProps = {
	showModal: boolean,
	selectedDeck: string | null,
	setSelectedDeck: (deck: string) => void,
	confirmDeckSelection: () => void
};

export type CardInspectModalProps = {
	inspectedCard: CardData | null,
	setInspectedCard: (card: CardData | null) => void
};