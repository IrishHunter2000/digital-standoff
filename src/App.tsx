import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TeamRevealModal from "./components/TeamRevealModal";
import DeckSelectModal from "./components/DeckSelectModal";
import CardInspectModal from "./components/CardInspectModal";
import Card from "./components/Card";
import Dice from "./components/Dice";
import Target from "./components/Target";
import BleedDice from "./components/BleedDice";
import { teamDecks } from "./context/team-decks";
import type { CardData, GameBoardCards, GameBoardHealths, GameBoardNames, GameBoardDecks, Turn } from "./types/types";
import shield from "./assets/icons/shield.png";
import evade from "./assets/icons/evade.png";
import { randomChoice, randomInt } from "./utils/random";

const names: GameBoardNames = { player: "Player", left: "CPU 1", center: "CPU 2", right: "CPU 3" };

export default function App() {
	const initialized = useRef(false);
	// opening menu
	const [selectedDeck, setSelectedDeck] = useState<string | null>(null);
	const [decksChosen, setDecksChosen] = useState(false);
	const [showTeamReveal, setShowTeamReveal] = useState(false);
	// player & cpu states
	const [decks, setDecks] = useState<GameBoardDecks>({ player: [], left: [], center: [], right: [] });
	const [reserves, setReserves] = useState<GameBoardDecks>({ player: [], left: [], center: [], right: [] });
	const [healths, setHealths] = useState<GameBoardHealths>({ player: 20, left: 20, center: 20, right: 20 });
	const [hand, setHand] = useState<CardData[]>([]);
	// game & board states
	const [boardPositions, setBoardPositions] = useState<Turn[]>(["player", "left", "center", "right"]);
	const [turnOrder, setTurnOrder] = useState<Turn[]>(["player", "left", "center", "right"]);
	const [gameState, setGameState] = useState("select-card");
	// played & selected cards
	const [selectedCard, setSelectedCard] = useState<CardData | null>(null);
	const [playedCards, setPlayedCards] = useState<GameBoardCards>({ player: null, left: null, center: null, right: null });
	const [selectedTarget, setSelectedTarget] = useState<"player" | "left" | "center" | "right" | null>(null);
	// dice rolling values
	const [powerDamage, setPowerDamage] = useState(0);
	const [evadedDamage, setEvadedDamage] = useState(0);
	const [bleedDamage, setBleedDamage] = useState(0);
	const [lostHealth, setLostHealth] = useState(0);
	// game board options
	const [inspectedCard, setInspectedCard] = useState<CardData | null>(null);
	// animation
	// const [movingToReserve, setMovingToReserve] = useState<CardData[]>([]);

	// Draw starting hand
	useEffect(() => {
		if (initialized.current || !decksChosen) return;
		initialized.current = true;
		drawHand(decks.player);
	}, [decksChosen]);

	function drawHand(cardsToDraw: CardData[]) {
		cardsToDraw.slice(0, 5).forEach((card, index) => {
			setTimeout(() => {
				setHand((prev) => [...prev, card]);

				setDecks((prev) => ({
					...prev,
					player: prev.player.filter((c) => c.id !== card.id)
				}));
			}, index * 300);
		});
	}

	function confirmDeckSelection() {
		if (!selectedDeck) return;

		const playerDeck = teamDecks.find((deck) => deck.name === selectedDeck);

		if (!playerDeck) return;

		// remove chosen deck
		const remainingDecks = teamDecks.filter((deck) => deck.name !== selectedDeck);

		// shuffle remaining
		const shuffled = shuffleDeck(remainingDecks);

		setDecks({
			player: shuffleDeck(playerDeck.champions),
			left: shuffleDeck(shuffled[0].champions),
			center: shuffleDeck(shuffled[1].champions),
			right: shuffleDeck(shuffled[2].champions),
		});

		// show reveal screen first
		setShowTeamReveal(true);
	}

	function shuffleDeck<T>(deck: T[]) {
		const shuffled = [...deck];
		for (let i = shuffled.length - 1; i > 0; i--) {
			const j = randomInt(0, i);

			[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
		}
		return shuffled;
	}

	function beginGame() {
		setShowTeamReveal(false);
		setDecksChosen(true);
	}

	function confirmSelection() {
		setGameState("card-played");
		setSelectedCard(null);

		setHand((prev) => prev.filter((c) => c.id !== selectedCard?.id));

		const newPlayedCards = {
			player: selectedCard,
			left: decks.left[0],
			center: decks.center[0],
			right: decks.right[0],
		};
		setPlayedCards(newPlayedCards);

		setDecks((prev) => ({
			...prev,
			left: prev.left.slice(1),
			center: prev.center.slice(1),
			right: prev.right.slice(1),
		}));

		const newTurnOrder = determineTurnOrder(newPlayedCards);
		const newBoard = setBoardForNewRound(newTurnOrder)
		setTurnOrder(newTurnOrder);
		if (newBoard[0] != "player") {
			setSelectedTarget(randomChoice(newBoard.slice(1)));
			setGameState("attack-roll-power");
		} else {
			setSelectedTarget(null);
			setGameState("select-target");
		}
	}

	function determineTurnOrder(playedCards: GameBoardCards) {
		const sortedTurnOrder = (Object.entries(playedCards) as [Turn, CardData | null][])
			.sort(([, cardA], [, cardB]) => {
				// null safety
				if (!cardA || !cardB) return 0;
				// highest reflex first
				if (cardA.reflex !== cardB.reflex) return (cardB.reflex - cardA.reflex);
				// tie breaker: highest power first
				return (cardB.power - cardA.power);
			})
			.map(([player]) => player);
		return sortedTurnOrder;
	}

	function setBoardForNewRound(newTurnOrder: Turn[]) {
		const newBoard = rotateBoardToPlayer(newTurnOrder[0]);
		setBoardPositions(newBoard);
		return newBoard;
	}

	function rotateBoardToPlayer(player: Turn) {
		const boardIndex = boardPositions.indexOf(player);
		return boardPositions.map((_, index) => boardPositions[(boardIndex + index) % boardPositions.length]);
	}

	function confirmTarget() {
		if (!selectedTarget) return;

		setGameState("attack-roll-power");
	}

	function dealDamage() {
		let bleed = 0;
		if (selectedTarget) {
			if (powerDamage > (evadedDamage + (playedCards[selectedTarget]?.shield || 0))) {
				const targetLostHealth = powerDamage - (evadedDamage + (playedCards[selectedTarget]?.shield || 0))
				setHealths((prev) => ({
					...prev,
					[selectedTarget]: prev[selectedTarget] - targetLostHealth,
				}));
				setLostHealth(targetLostHealth);
				bleed = playedCards[boardPositions[0]]?.bleed || 0;
			} else {
				setLostHealth(0);
			}
		}
		if (bleed) setGameState("attack-roll-bleed");
		else setGameState("finish-turn");
	}

	function dealBleedDamage() {
		if (selectedTarget && selectedTarget != "player") {
			setHealths((prev) => ({
				...prev,
				[selectedTarget]: prev[selectedTarget] - bleedDamage,
			}));
		} else if (playedCards["player"]) {
			setHealths((prev) => ({
				...prev,
				["player"]: prev["player"] - bleedDamage,
			}));
		}
		setLostHealth((prev) => prev + bleedDamage);
		setGameState("finish-turn");
	}
	
	function drawCard() {
		if (!decks.player.length) return;
		const drawnCard = decks.player[0];

		setHand((prevHand) => {
			// Prevent duplicate insertion
			if (prevHand.some((card) => card.id === drawnCard.id)) return prevHand;
			return [...prevHand, drawnCard];
		});

		setDecks((prev) => ({
			...prev,
			player: decks.player.slice(1)
		}));
	}

	function advanceTurn(newTurnOrder: Turn[]) {
		const currentTurnIndex = newTurnOrder.indexOf(boardPositions[0]);
		const nextTurn = newTurnOrder[(currentTurnIndex + 1) % newTurnOrder.length];
		const newBoard = rotateBoardToPlayer(nextTurn);
		setBoardPositions(newBoard);
		return newBoard;
	}

	function finishTurn() {
		const newBoard = advanceTurn(turnOrder);
		const newTarget = randomChoice(newBoard.slice(1));
		if (newBoard[0] != "player") {
			setSelectedTarget(newTarget);
			setGameState("attack-roll-power");
		} else {
			setSelectedTarget(null);
			setGameState("select-target");
		}
		setPowerDamage(0);
		setEvadedDamage(0);
		setLostHealth(0);
		setBleedDamage(0);
	}

	function finishRound() {
		let updatedReserves: any = {};

		if (playedCards.player) {
			// setMovingToReserve([playedCards["player"]]);
			updatedReserves = {
				player: [...reserves.player, playedCards.player],
				left: [...reserves.left, playedCards.left],
				center: [...reserves.center, playedCards.center],
				right: [...reserves.right, playedCards.right]
			};

			setTimeout(() => {
				setReserves(updatedReserves);

				// setMovingToReserve([]);
			}, 500);
		}

		setPowerDamage(0);
		setEvadedDamage(0);
		setLostHealth(0);
		setBleedDamage(0);
		setGameState("select-card");
		setPlayedCards({ player: null, left: null, center: null, right: null });
		setBoardPositions(["player", "left", "center", "right"]);
		setTurnOrder(["player", "left", "center", "right"]);

		// If both hand and deck are empty after this round,
		// reshuffle reserve into deck and draw 5 new cards
		if (hand.length === 0 && decks.player.length === 0) {
			const reshuffledDeck = shuffleDeck(updatedReserves.player) as CardData[];

			setDecks({
				player: reshuffledDeck,
				left: shuffleDeck(updatedReserves.left),
				center: shuffleDeck(updatedReserves.center),
				right: shuffleDeck(updatedReserves.right),
			});
			setReserves({ player: [], left: [], center: [], right: [] });

			drawHand(reshuffledDeck);
		} else {
			drawCard();
		}
	}

  return (
		<div className="w-screen h-screen bg-black-900 relative overflow-hidden">
			{/* PLAYER HEALTH */}
			{gameState != "select-card" && (
				<div className="absolute w-[400px] flex justify-center text-3xl top-10 right-1/2 translate-x-[200px]">
					{names[boardPositions[0]]}'s turn
				</div>
			)}
			{/* PLAYER HEALTH */}
			<div className="absolute flex flex-col items-center top-22 right-1/2 -translate-x-127">
                <div className="text-white mb-2">{names[boardPositions[0]]}</div>
				<div className="px-6 py-2 bg-red-700 text-white rounded-xl font-bold text-xl shadow-xl">
					HP: {healths[boardPositions[0]]}
				</div>
			</div>
			{/* CENTER BOARD */}
			<div className="absolute w-[320px] h-[448px] flex flex-col items-center justify-center bottom-70 right-1/2 -translate-x-102">
				<AnimatePresence mode="wait">
					<motion.div
						key={playedCards[boardPositions[0]]?.id}
						layoutId={`card-${playedCards[boardPositions[0]]?.id}`}
						initial={{ opacity: 0, y: -50, scale: 0.5 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						transition={{
							type: "spring",
							stiffness: 200,
							damping: 20,
						}}
					>
						<Card
							card={playedCards[boardPositions[0]] || {} as CardData}
							playedCard={true}
							onContextMenu={(e: any) => {
								e.preventDefault();
								setInspectedCard(playedCards[boardPositions[0]]);
							}}
						/>
					</motion.div>
				</AnimatePresence>
			</div>
			{/* TARGETS */}
			<div className="absolute flex flex-col top-2 left-1/2 translate-x-102 gap-2">
				{/* TOP TARGET */}
				<Target
					TargetID={names[boardPositions[1]]}
					TargetCard={playedCards[boardPositions[1]]}
					TargetHealth={healths[boardPositions[1]]}
					isSelectable={gameState == "select-target"}
					isSelected={selectedTarget == boardPositions[1]}
					setSelectedTarget={() => setSelectedTarget(boardPositions[1])}
					setInspectedCard={setInspectedCard}
				/>
				{/* MIDDLE TARGET */}
				<Target
					TargetID={names[boardPositions[2]]}
					TargetCard={playedCards[boardPositions[2]]}
					TargetHealth={healths[boardPositions[2]]}
					isSelectable={gameState == "select-target"}
					isSelected={selectedTarget == boardPositions[2]}
					setSelectedTarget={() => setSelectedTarget(boardPositions[2])}
					setInspectedCard={setInspectedCard}
				/>
				{/* BOTTOM TARGET */}
				<Target
					TargetID={names[boardPositions[3]]}
					TargetCard={playedCards[boardPositions[3]]}
					TargetHealth={healths[boardPositions[3]]}
					isSelectable={gameState == "select-target"}
					isSelected={selectedTarget == boardPositions[3]}
					setSelectedTarget={() => setSelectedTarget(boardPositions[3])}
					setInspectedCard={setInspectedCard}
				/>
			</div>
			{/* DECK */}
			<div className="absolute bottom-6 right-1/2 -translate-x-135">
				<motion.div
					whileHover={{ scale: 1.05 }}
					className="w-32 h-44 bg-gray-800 rounded-xl border-4 border-gray-600 shadow-2xl flex items-center justify-center text-white font-bold"
				>
					Deck ({decks.player.length})
				</motion.div>
			</div>
			<div className="absolute h-[200px] w-[170px] flex flex-col items-center justify-start top-75 left-1/2 -translate-x-[85px]">
				{gameState == "select-card" && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							className={"text-white text-2xl font-bold"}
						>
							Select a card
						</motion.div>
				)}
				{selectedCard && (
					<motion.button
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						onClick={confirmSelection}
						className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-xl shadow-lg font-bold"
					>
						Confirm Selection
					</motion.button>
				)}
				{/* TARGET PROMPT */}
				{gameState == "select-target" && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className={"text-white text-2xl font-bold"}
					>
						Select a Target
					</motion.div>
				)}
				{/* TARGET CONFIRM BUTTON */}
				{gameState == "select-target" && selectedTarget && (
					<motion.button
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						onClick={confirmTarget}
						className="mt-4 px-6 py-3 bg-red-600 text-white rounded-xl shadow-lg font-bold"
					>
						Confirm Target
					</motion.button>
				)}
				{/* ATTACK PROMPT */}
				{gameState.includes("attack") && !gameState.includes("bleed") && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className={`text-white text-2xl font-bold`}
					>
						ATTACK!
					</motion.div>
				)}
				{/* DEAL DAMAGE BUTTON */}
				{gameState == "attack-deal-damage" && (
					<motion.button
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
						onClick={dealDamage}
						className="mt-4 px-6 py-3 bg-yellow-500 text-white rounded-xl shadow-lg font-bold"
					>
						Deal Damage!
					</motion.button>
				)}
				{/* FINISH ROUND */}
				{(gameState == "finish-turn" || gameState.includes("bleed")) && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className={"flex flex-col items-center text-white font-bold"}
					>
						{/* HEALTH LOST */}
						<div className="flex text-center text-2xl">
							Target Health Lost
						</div>
						<div className="mt-4 text-5xl">{lostHealth}</div>
						{/* FINISH ROUND BUTTON */}
						{!gameState.includes("bleed") && (
							<motion.button
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								onClick={() => boardPositions[0] == turnOrder[3] ? finishRound() : finishTurn()}
								className="mt-6 px-6 py-3 bg-yellow-500 rounded-xl shadow-lg"
							>
								{boardPositions[0] == turnOrder[3] ? "Finish Round" : "Finish Turn"}
							</motion.button>
						)}
					</motion.div>
				)}
			</div>
			{/* PLAYER'S TURN DICE ROLLER */}
			{gameState.includes("attack") && !gameState.includes("bleed") && (
				<div className="absolute h-[448px] w-[300px] flex flex-col justify-center top-30 right-1/2 -translate-x-20">
						<Dice
							numDice={playedCards[boardPositions[0]]?.power}
							rollType="Power"
							rolled={!gameState.includes("attack-roll-power")}
							setGameState={() => {
								if (selectedTarget && (playedCards[selectedTarget]?.evade || 0) > 0) {
									setGameState("attack-roll-evade")
								} else {
									setGameState("attack-deal-damage")									
								}
							}}
							setResult={setPowerDamage}
						/>
				</div>
			)}
			{/* TARGET DEFENSES */}
			{gameState.includes("attack") && !gameState.includes("bleed") && (
				<div className="absolute h-[448px] w-[300px] flex flex-col justify-center top-30 left-1/2 translate-x-20 gap-10">
					<div className="flex flex-col items-center gap-5 text-white text-2xl font-bold">
						Defenses:
						<div className="flex flex-row items-center">
							<img
								src={shield}
								alt={"Shield"}
								className="w-[40px] mr-2"
							/>
							{selectedTarget ? playedCards[selectedTarget]?.shield : 0}
						</div>
						<div className="flex flex-row items-center">
							<img
								src={evade}
								alt={"Evade"}
								className="w-[40px] mr-2"
							/>
							{selectedTarget ? playedCards[selectedTarget]?.evade : 0}
						</div>
					</div>
					{selectedTarget && (playedCards[selectedTarget]?.evade || 0) > 0 && (
						<div className="w-[300px] flex flex-col">
							<Dice
								numDice={selectedTarget ? playedCards[selectedTarget]?.evade : 0}
								rollType="Evade"
								rolled={gameState == "attack-deal-damage"}
								rollable={gameState == "attack-roll-evade"}
								setGameState={() => setGameState("attack-deal-damage")}
								setResult={setEvadedDamage}
							/>
						</div>
					)}
					<div className="w-[300px] flex flex-col items-center text-white text-2xl font-bold">
						Total Block: {(selectedTarget ? playedCards[selectedTarget]?.shield || 0 : 0) + evadedDamage}
						<div className="flex flex-row">
							(
							<img
								src={shield}
								alt={"Shield"}
								className="w-[30px]"
							/>
							+
							<img
								src={evade}
								alt={"Evade"}
								className="w-[30px]"
							/>
							)
						</div>
					</div>
				</div>
			)}
			{/* BLEED DICE ROLLER */}
			{gameState.includes("bleed") && (
				<div className="absolute h-[448px] w-[300px] flex flex-col items-center justify-center top-30 left-1/2 translate-x-20">
					<BleedDice
						maxBleed={playedCards["player"]?.bleed}
						rollType="Bleed"
						rolled={gameState != "attack-roll-bleed"}
						setGameState={() => setGameState("attack-deal-bleed-damage")}
						setResult={setBleedDamage}
					/>
					{/* DEAL DAMAGE BUTTON */}
					{gameState == "attack-deal-bleed-damage" && (
						<motion.button
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							onClick={dealBleedDamage}
							className="mt-4 px-6 py-3 bg-yellow-500 text-white rounded-xl shadow-lg font-bold"
						>
							Deal Bleed Damage!
						</motion.button>
					)}
				</div>
			)}
			{/* HAND */}
			<div className="absolute bottom-6 left-1/2 -translate-x-1/2">
				<div className="flex gap-4">
					<AnimatePresence>
						{hand.map((card) => (
							<motion.div
								key={card.id}
								layout
								initial={{ opacity: 0, y: 200, scale: 0.5 }}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								exit={{ opacity: 0, y: 100, scale: 0.5 }}
								transition={{ type: "spring", stiffness: 300, damping: 25 }}
							>
								<Card
									card={card}
									onClick={() => {
										if (gameState != "card-played") {
											setSelectedCard(card);
										}
									}}
									selected={selectedCard?.id === card.id}
									playerHand={true}
									clickable={gameState == "select-card"}
									onContextMenu={(e: any) => {
										e.preventDefault();
										setInspectedCard(card);
									}}
								/>
							</motion.div>
						))}
					</AnimatePresence>
				</div>
			</div>
			{/* RESERVE */}
			<div className="absolute bottom-6 left-1/2 translate-x-135">
				<div className="relative w-32 h-44">
					<motion.div
						layout
						className="absolute inset-0 bg-red-800 rounded-xl border-4 border-red-600 shadow-2xl flex items-center justify-center text-white font-bold"
					>
						Reserve ({reserves.player.length})
					</motion.div>

					{/* <AnimatePresence>
						{movingToReserve.map((card) => (
							<motion.div
								key={`reserve-${card.id}`}
								layoutId={`card-${card.id}`}
								className="absolute inset-0"
							>
								<Card card={card} />
							</motion.div>
						))}
					</AnimatePresence> */}
				</div>
			</div>
			{/* CARD INSPECT MODAL */}
			<CardInspectModal
				inspectedCard={inspectedCard}
				setInspectedCard={setInspectedCard}
			/>
			{/* DECK SELECT MODAL */}
			<DeckSelectModal
				showModal={!decksChosen}
				selectedDeck={selectedDeck}
				setSelectedDeck={setSelectedDeck}
				confirmDeckSelection={confirmDeckSelection}
			/>
			{/* TEAM REVEAL MODAL */}
			<TeamRevealModal
				showModal={showTeamReveal}
				decks={decks}
				names={names}
				beginGame={beginGame}
			/>
		</div>
	);
}