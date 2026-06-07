import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import bleed from "../assets/icons/bleed.png";
import miss from "../assets/icons/miss.png";
import type { BleedDieProps, SingleDieProps } from "../types/types";

function SingleBleedDie({ value, rolling }: SingleDieProps) {
	const Icon = value === 1 ? bleed : miss;

	return (
		<div className="flex flex-col items-center">
			<motion.div
				animate={rolling ? {rotate: [0, 180, 360, 540, 720], scale: 1} : {}}
				transition={{
					duration: 0.8,
					ease: "easeInOut",
				}}
				className={`
					w-16 h-16
					rounded-2xl
					shadow-2xl
					flex items-center justify-center
					bg-red-800
					border-2 border-red-600
				`}
			>
				<img
					src={Icon}
					alt="Bleed"
					className="w-16 h-16 object-contain rounded-[16px]"
				/>
			</motion.div>
		</div>
	);
}

export default function BleedDice({ maxBleed=3, rollType, rolled, rollable=true, setGameState, setResult }: BleedDieProps) {
	const [value, setValue] = useState(1);
	const [rolling, setRolling] = useState(false);
	const [total, setTotal] = useState(0);
	const [currentBleed, setCurrentBleed] = useState(0);
	const [canRollAgain, setCanRollAgain] = useState(true);

	useEffect(() => {
		setValue(1);
		setTotal(0);
		setCurrentBleed(0);
		setCanRollAgain(true);
	}, [maxBleed]);

	function rollDice() {
		if (rolling || !canRollAgain) return;

		setRolling(true);

		const interval = setInterval(() => {
			setValue(Math.round(Math.random()));
		}, 100);

		setTimeout(() => {
			clearInterval(interval);

			const result =
				Math.random() < 0.5 ? 0 : 1;

			setValue(result);

			// MISS → end rolling
			if (result === 0) {
				setTotal(currentBleed);
				setResult(currentBleed);

				setRolling(false);
				setCanRollAgain(false);

				setGameState();
				return;
			}

			// SUCCESS → increment bleed
			const newBleed = currentBleed + 1;

			setCurrentBleed(newBleed);
			setTotal(newBleed);

			// reached max bleed
			if (newBleed >= maxBleed) {
				setResult(newBleed);

				setRolling(false);
				setCanRollAgain(false);

				setGameState();
				return;
			}

			// player must manually click again
			setRolling(false);
		}, 800);
	}

	return (
		<div className="flex flex-col items-center justify-center">
			<div className="flex flex-col items-center gap-3">
				{canRollAgain && (
					<div className="text-white text-2xl font-bold">
						BLEED!
					</div>
				)}
				<div className="h-[45px]">
					{!rolled && rollable && canRollAgain && (
						<motion.button
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							onClick={rollDice}
							disabled={rolling}
							className="px-6 py-3 bg-red-600 text-white rounded-xl shadow-lg font-bold"
						>
							{rolling ? "Rolling..." : currentBleed > 0 ? "Roll Again" : "Roll Bleed Die"}
						</motion.button>
					)}
					{!canRollAgain && (
						<div className="h-[45px] text-white text-2xl font-bold">
							BLEED STOPPED!
						</div>
					)}
				</div>
				<div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
					<SingleBleedDie
						value={value}
						rollType={rollType}
						rolling={rolling}
					/>
				</div>
				<div className="mt-4 flex flex-col items-center text-white font-bold">
					<div className="flex text-center text-lg">
						Health Lost to Bleed
					</div>
					<div className="mt-2 text-3xl">{total}</div>
				</div>
			</div>
		</div>
	);
}
