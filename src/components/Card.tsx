import type { CardProps } from "../types/types";
import targetCursor from "../assets/ui/target-cursor.png";

export default function Card({ card, onClick, selected, playerHand, clickable, playedCard, inspected, onContextMenu }: CardProps) {
	const targetCursorStyle = {
		cursor: `url(${targetCursor}) 32 32, crosshair`,
	};

	return (
		<div
			onClick={onClick}
			className={`
				${playedCard ? "h-full w-full" : "w-40 h-56"}
				bg-black
				rounded-xl
				shadow-lg
				transition-all
				duration-200
				select-none
				flex
				flex-col
				justify-between
				${clickable ? "cursor-pointer hover:-translate-y-2 hover:scale-105" : ""}
				${selected ? `border-4 scale-105 ${playerHand ? "border-blue-500" : "border-red-500"}` : ""}
				${inspected ? "scale-400" : ""}
			`}
			style={clickable && !playerHand
				? targetCursorStyle
				: undefined
			}
			onContextMenu={onContextMenu}
		>
			<img
				src={card.image}
				alt={card.name}
				className="w-full h-full object-cover rounded-lg"
			/>
		</div>
	);
}