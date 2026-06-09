import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react";
import type { DiceProps, SingleDieProps } from "../types/types";
import { randomInt } from "../utils/random";

const diceIcons = {
  1: Dice1,
  2: Dice2,
  3: Dice3,
  4: Dice4,
  5: Dice5,
  6: Dice6,
};

function SingleDie({ value, rollType, rolling }: SingleDieProps) {
	const Icon = diceIcons[value as keyof typeof diceIcons];

	return (
		<div className="flex flex-col items-center">
			<motion.div
				animate={rolling ? {rotate: [0, 180, 360, 540, 720], scale: 1} : {}}
					transition={{
					duration: 0.8,
					ease: "easeInOut",
				}}
				className={`${rollType === "Power" ? "bg-black" : "bg-yellow-600"} rounded-2xl shadow-2xl`}
			>
				<Icon className="w-16 h-16" />
			</motion.div>

			<div className="font-bold text-white">
				{value}
			</div>
		</div>
	);
}

export default function Dice({ numDice=0, rollType, rolled, rollable=true, setGameState, setResult }: DiceProps) {
	const [values, setValues] = useState<number[]>([]);
	const [rolling, setRolling] = useState(false);
	const [total, setTotal] = useState(0);

	useEffect(() => {
		setValues(Array.from({ length: numDice }, () => 1))
	}, [numDice])

	function rollDice() {
		if (rolling) return;

		setRolling(true);

		const interval = setInterval(() => {
			setValues(Array.from({ length: numDice }, () => randomInt(1, 6)));
		}, 100);

		setTimeout(() => {
			clearInterval(interval);
			const diceValues = Array.from({ length: numDice }, () => randomInt(1, 6));
			setValues(diceValues);
			const diceResult = diceValues.reduce((total, die) => {
				if (die === 6) return total + 2;
				if (die >= 4) return total + 1;
				return total;
			}, 0)
			setTotal(diceResult);
			setResult(diceResult);
			setRolling(false);
			setGameState();
		}, 800);
	}

	return (
		<div className="flex flex-col items-center justify-center">
			<div className="flex flex-col items-center gap-3">
				<div className="h-[45px]">
					{!rolled && rollable && (
						<motion.button
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							onClick={rollDice}
							disabled={rolling}
							className="px-6 py-3 bg-red-600 text-white rounded-xl shadow-lg font-bold"
						>
							{rolling ? "Rolling..." : `Roll ${rollType} Dice`}
						</motion.button>
					)}
					{rolled ? (
						<div className="h-[45px] text-white text-2xl font-bold">
							{rolled ? `${rollType === "Power" ? "Damage": "Evade"}: ${total}` : "Wait"}
						</div>
					) : !rollable && rollType === "Evade" && (
						<div className="text-white text-md">
							Waiting for Power roll...
						</div>
					)}
				</div>
				<div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
					{values.map((value, index) => (
						<SingleDie
							key={index}
							value={value}
							rollType={rollType}
							rolling={rolling}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
