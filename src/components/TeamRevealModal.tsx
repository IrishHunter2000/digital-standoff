import { AnimatePresence, motion } from "framer-motion";
import { teamDecks } from "../context/team-decks";
import type { TeamRevealModalProps } from "../types/types";

export default function TeamRevealModal({showModal, decks, names, beginGame}: TeamRevealModalProps) {
    return (
        <AnimatePresence>
            {showModal && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center text-white"
                >
                    <h1 className="text-white text-5xl font-bold mb-12">
                        Teams Selected
                    </h1>

                    <div className="grid grid-cols-4 gap-8 mb-10">
                        {(["player", "left", "center", "right"] as const).map((side, index) => {
                            const selectedTeam = teamDecks.find((team) => team.champions.includes(decks[side][0]));

                            return (
                                <div key={selectedTeam?.name} className="flex flex-col items-center">
                                    <div className="text-xl mb-2">
                                        {names[side]}
                                    </div>
                                    <motion.div
                                        key={side}
                                        initial={{
                                            opacity: 0,
                                            y: 50,
                                            scale: 0.8,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                            delay: index * 0.35,
                                        }}
                                        className="w-72 h-100 rounded-2xl border-1 text-center flex flex-col justify-between items-center"
                                        style={{
                                            borderColor: selectedTeam?.color === "black" ? "dimgray": selectedTeam?.color,
                                        }}
                                    >
                                        <img
                                            src={selectedTeam?.title}
                                            alt={"Team Image"}
                                        />
                                        <div className="flex flex-row">
                                            <img
                                                src={selectedTeam?.teamup}
                                                alt={"Team Image"}
                                                className="h-[255px] rounded-2xl"
                                            />
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>

                    <motion.button
                        initial={{
                            opacity: 0,
                            y: 20,
                            scale: 0.9,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        transition={{
                            duration: 0.4,
                            delay: 1.6,
                        }}
                        whileHover={{
                            scale: 1.05,
                        }}
                        whileTap={{
                            scale: 0.95,
                        }}
                        onClick={beginGame}
                        className="absolute bottom-30 px-8 py-4 rounded-xl font-bold text-xl !bg-gray-900"
                    >
                        Begin Game
                    </motion.button>
                </motion.div>
            )}
        </AnimatePresence>
    )
}