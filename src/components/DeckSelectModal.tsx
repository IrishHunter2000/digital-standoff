import { AnimatePresence, motion } from "framer-motion";
import { teamDecks } from "../context/team-decks";
import type { DeckSelectModalProps } from "../types/types";

export default function DeckSelectModal({showModal, selectedDeck, setSelectedDeck, confirmDeckSelection}: DeckSelectModalProps) {
    return (
        <AnimatePresence>
            {showModal && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center text-white"
                >
                    {selectedDeck && (
                        <img
                            src={teamDecks.find((team) => team.name === selectedDeck)?.title}
                            alt={"Team Image"}
                            className="absolute -z-1 scale-200 opacity-10"
                        />
                    )}
                    <h1 className="text-4xl font-bold mb-8">
                        Choose Your Team
                    </h1>

                    <div className="grid grid-cols-4 gap-6 mb-8">
                        {teamDecks.map((team) => (
                            <motion.button
                                whileHover={{
                                    scale: 1.1,
                                    y: -8,
                                }}
                                whileTap={{
                                    scale: 1.05,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 250,
                                    damping: 18,
                                }}
                                key={team.name}
                                onClick={() => setSelectedDeck(team.name)}
                                className={`
                                    w-48 h-36 rounded-2xl
                                    !p-0 flex flex-col justify-center items-center
                                    cursor-pointer
                                    ${selectedDeck === team.name ? "scale-110 shadow-2xl" : "bg-zinc-900"}
                                `}
                                style={{
                                    borderColor: team.color === "black" ? "dimgray": team.color,
                                    backgroundColor: selectedDeck === team.name ? team.background : "black"
                                }}
                            >
                                <img
                                    src={team.title}
                                    alt={"Team Image"}
                                />
                                {/* <div className="flex flex-row text-sm mt-2">
                                    <img
                                        src={team.image}
                                        alt={"Team Image"}
                                        className="w-5 mr-2 rounded"
                                    />
                                    {team.name}
                                </div> */}
                            </motion.button>
                        ))}
                    </div>

                    {selectedDeck && (
                        <motion.button
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            onClick={confirmDeckSelection}
                            className="absolute bottom-45 px-8 py-4 rounded-xl font-bold text-xl !bg-gray-900"
                        >
                            Confirm Deck
                        </motion.button>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    )
}