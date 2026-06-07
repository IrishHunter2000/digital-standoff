import { AnimatePresence, motion } from "framer-motion";
import type { CardInspectModalProps } from "../types/types";
import Card from "./Card";

export default function CardInspectModal({inspectedCard, setInspectedCard}: CardInspectModalProps) {
    return (
        <AnimatePresence>
            {inspectedCard && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setInspectedCard(null)}
                    onContextMenu={(e: any) => {
                        e.preventDefault();
                        setInspectedCard(null);
                    }}
                    className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center"
                >
                    <motion.div
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 250, damping: 20 }}
                        onClick={() => setInspectedCard(null)}
                        onContextMenu={(e: any) => {
                            e.preventDefault();
                            setInspectedCard(null);
                        }}
                    >
                        <Card card={inspectedCard} inspected={true} />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}