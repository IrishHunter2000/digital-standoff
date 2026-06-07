import { AnimatePresence, motion } from "framer-motion";
import Card from "./Card";
import type { TargetProps } from "../types/types";

export default function Target({ TargetID, TargetCard, TargetHealth, isSelectable, isSelected, setSelectedTarget, setInspectedCard }: TargetProps) {
	return (
        <div className="w-[270px] h-[224px] flex flex-row items-center">
            <AnimatePresence mode="wait">
                {TargetCard && (
                    <motion.div
                        key={TargetCard.id}
                        initial={{ opacity: 0, y: -50, scale: 0.5 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
						transition={{
							type: "spring",
							stiffness: 200,
							damping: 20,
						}}
                    >
                        <Card
                            card={TargetCard}
                            onClick={() => {
                                if (isSelectable) {
                                    setSelectedTarget();
                                }
                            }}
                            selected={isSelected}
                            playerHand={false}
                            clickable={isSelectable}
                            onContextMenu={(e: any) => {
                                e.preventDefault();
                                setInspectedCard(TargetCard);
                            }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="w-[90px] flex flex-col items-center ml-2 ml-auto">
                <div className="text-white mb-2">{TargetID}</div>
                <div className="mb-4 px-4 py-1 bg-red-700 text-white rounded-lg font-bold shadow">
                    HP: {TargetHealth}
                </div>
            </div>
        </div>
    )
}