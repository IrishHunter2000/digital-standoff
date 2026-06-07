import type { TeamDeck } from "../types/types";
import { cardImages } from "../utils/card-images";

export const teamDecks: TeamDeck[] = [
	{
		name: "ATLAS",
		color: "red",
		background: "rgb(50, 0, 0)",
		image: cardImages["atlas/red"],
		title: cardImages["atlas/ATLAS"],
		teamup: cardImages["atlas/atlas-teamup"],
		champions: [
			{
				id: 1,
				name: "Berserker",
				reflex: 8,
				power: 3,
				bleed: 3,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["atlas/Berserker"]
			},
			{
				id: 2,
				name: "Outlander",
				reflex: 7,
				power: 6,
				bleed: 3,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["atlas/Outlander"]
			},
			{
				id: 3,
				name: "Gimmick",
				reflex: 6,
				power: 9,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["atlas/Gimmick"]
			},
			{
				id: 4,
				name: "Cold Snap",
				reflex: 5,
				power: 3,
				bleed: 2,
				shield: 2,
				evade: 0,
				description: "",
				image: cardImages["atlas/Cold Snap"]
			},
			{
				id: 5,
				name: "Wave Walker",
				reflex: 4,
				power: 4,
				bleed: 0,
				shield: 3,
				evade: 0,
				description: "",
				image: cardImages["atlas/Wave Walker"]
			},
			{
				id: 6,
				name: "Sparky",
				reflex: 3,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["atlas/Sparky"]
			},
			{
				id: 7,
				name: "Shadow Lynx",
				reflex: 2,
				power: 4,
				bleed: 3,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["atlas/Shadow Lynx"]
			},
			{
				id: 8,
				name: "Shade",
				reflex: 1,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["atlas/Shade"]
			},
		]
	},
	{
		name: "Blade",
		color: "black",
		background: "rgb(22, 22, 22)",
		image: cardImages["blade/black"],
		title: cardImages["blade/Blade"],
		teamup: cardImages["blade/blade-teamup"],
		champions: [
			{
				id: 9,
				name: "Hacker",
				reflex: 8,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["blade/Hacker"]
			},
			{
				id: 10,
				name: "Viper",
				reflex: 7,
				power: 3,
				bleed: 5,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["blade/Viper"]
			},
			{
				id: 11,
				name: "Mad Manta",
				reflex: 6,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["blade/Mad Manta"]
			},
			{
				id: 12,
				name: "Florence Knight",
				reflex: 5,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["blade/Florence Knight"]
			},
			{
				id: 13,
				name: "Blaze",
				reflex: 4,
				power: 5,
				bleed: 4,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["blade/Blaze"]
			},
			{
				id: 14,
				name: "Warden",
				reflex: 3,
				power: 2,
				bleed: 0,
				shield: 2,
				evade: 0,
				description: "",
				image: cardImages["blade/Warden"]
			},
			{
				id: 15,
				name: "Badal",
				reflex: 2,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["blade/Badal"]
			},
			{
				id: 16,
				name: "Horizon",
				reflex: 1,
				power: 4,
				bleed: 0,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["blade/Horizon"]
			}
		]
	},
	{
		name: "Keepers of the Nexus",
		color: "green",
		background: "rgb(0, 50, 0)",
		image: cardImages["keepers-of-the-nexus/green"],
		title: cardImages["keepers-of-the-nexus/Keepers of the Nexus"],
		teamup: cardImages["keepers-of-the-nexus/keepers-of-the-nexus-teamup"],
		champions: [
			{
				id: 17,
				name: "Apollos",
				reflex: 9,
				power: 3,
				bleed: 0,
				shield: 1,
				evade: 1,
				description: "",
				image: cardImages["keepers-of-the-nexus/Apollos"]
			},
			{
				id: 18,
				name: "Reverb",
				reflex: 7,
				power: 3,
				bleed: 1,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["keepers-of-the-nexus/Reverb"]
			},
			{
				id: 19,
				name: "Matrix",
				reflex: 6,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 1,
				description: "",
				image: cardImages["keepers-of-the-nexus/Matrix"]
			},
			{
				id: 20,
				name: "Lotus",
				reflex: 5,
				power: 4,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["keepers-of-the-nexus/Lotus"]
			},
			{
				id: 21,
				name: "Winter",
				reflex: 4,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["keepers-of-the-nexus/Winter"]
			},
			{
				id: 22,
				name: "Wink",
				reflex: 3,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["keepers-of-the-nexus/Wink"]
			},
			{
				id: 23,
				name: "Phantom",
				reflex: 2,
				power: 0,
				bleed: 0,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["keepers-of-the-nexus/Phantom"]
			},
			{
				id: 24,
				name: "Juggernaut",
				reflex: 1,
				power: 5,
				bleed: 4,
				shield: 3,
				evade: 0,
				description: "",
				image: cardImages["keepers-of-the-nexus/Juggernaut"]
			}
		]
	},
	{
		name: "CROSS",
		color: "orange",
		background: "rgb(50, 35, 0)",
		image: cardImages["cross/orange"],
		title: cardImages["cross/CROSS"],
		teamup: cardImages["cross/cross-teamup"],
		champions: [
			{
				id: 25,
				name: "Nightleaf",
				reflex: 8,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["cross/Nightleaf"]
			},
			{
				id: 26,
				name: "R.E.Z.",
				reflex: 7,
				power: 3,
				bleed: 0,
				shield: 1,
				evade: 0,
				description: "",
				image: cardImages["cross/REZ"]
			},
			{
				id: 27,
				name: "Engineer",
				reflex: 6,
				power: 6,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["cross/Engineer"]
			},
			{
				id: 28,
				name: "Hornet",
				reflex: 5,
				power: 3,
				bleed: 3,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["cross/Hornet"]
			},
			{
				id: 29,
				name: "Zanick Rise",
				reflex: 4,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 4,
				description: "",
				image: cardImages["cross/Zanick Rise"]
			},
			{
				id: 30,
				name: "Remaster",
				reflex: 3,
				power: 3,
				bleed: 3,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["cross/Remaster"]
			},
			{
				id: 31,
				name: "Molten Blast",
				reflex: 2,
				power: 5,
				bleed: 4,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["cross/Molten Blast"]
			},
			{
				id: 32,
				name: "Agent K.O.",
				reflex: 1,
				power: 4,
				bleed: 0,
				shield: 0,
				evade: 4,
				description: "",
				image: cardImages["cross/Agent KO"]
			}
		]
	},
	{
		name: "Royal Guardians",
		color: "purple",
		background: "rgb(50, 0, 50)",
		image: cardImages["royal-guardians/purple"],
		title: cardImages["royal-guardians/Royal Guardians"],
		teamup: cardImages["royal-guardians/royal-guardians-teamup"],
		champions: [
			{
				id: 33,
				name: "Artemis",
				reflex: 8,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["royal-guardians/Artemis"]
			},
			{
				id: 34,
				name: "Quicksand",
				reflex: 7,
				power: 4,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["royal-guardians/Quicksand"]
			},
			{
				id: 35,
				name: "Mind Meld",
				reflex: 6,
				power: 0,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["royal-guardians/Mind Meld"]
			},
			{
				id: 36,
				name: "Boost",
				reflex: 5,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["royal-guardians/Boost"]
			},
			{
				id: 37,
				name: "Fission",
				reflex: 4,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["royal-guardians/Fission"]
			},
			{
				id: 38,
				name: "Namtab",
				reflex: 3,
				power: 4,
				bleed: 0,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["royal-guardians/Namtab"]
			},
			{
				id: 39,
				name: "Crazy Eight",
				reflex: 2,
				power: 3,
				bleed: 0,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["royal-guardians/Crazy Eight"]
			},
			{
				id: 40,
				name: "Bulwark",
				reflex: 1,
				power: 6,
				bleed: 3,
				shield: 3,
				evade: 0,
				description: "",
				image: cardImages["royal-guardians/Bulwark"]
			}
		]
	},
	{
		name: "Galactic Corps",
		color: "blue",
		background: "rgb(0, 0, 50)",
		image: cardImages["galactic-corps/blue"],
		title: cardImages["galactic-corps/Galactic Corps"],
		teamup: cardImages["galactic-corps/galactic-corps-teamup"],
		champions: [
			{
				id: 41,
				name: "Guardian",
				reflex: 8,
				power: 0,
				bleed: 0,
				shield: 4,
				evade: 0,
				description: "",
				image: cardImages["galactic-corps/Guardian"]
			},
			{
				id: 42,
				name: "Zinger",
				reflex: 7,
				power: 4,
				bleed: 1,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["galactic-corps/Zinger"]
			},
			{
				id: 43,
				name: "Network",
				reflex: 6,
				power: 6,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["galactic-corps/Network"]
			},
			{
				id: 44,
				name: "Blue Saber",
				reflex: 5,
				power: 4,
				bleed: 3,
				shield: 2,
				evade: 0,
				description: "",
				image: cardImages["galactic-corps/Blue Saber"]
			},
			{
				id: 45,
				name: "Iron Lung",
				reflex: 4,
				power: 4,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["galactic-corps/Iron Lung"]
			},
			{
				id: 46,
				name: "Wonder",
				reflex: 3,
				power: 3,
				bleed: 0,
				shield: 1,
				evade: 0,
				description: "",
				image: cardImages["galactic-corps/Wonder"]
			},
			{
				id: 47,
				name: "Broadcast",
				reflex: 2,
				power: 4,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["galactic-corps/Broadcast"]
			},
			{
				id: 48,
				name: "Cypher",
				reflex: 1,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 4,
				description: "",
				image: cardImages["galactic-corps/Cypher"]
			}
		]
	},
	{
		name: "Fusion Factor",
		color: "white",
		background: "rgb(50, 50, 50)",
		image: cardImages["fusion-factor/white"],
		title: cardImages["fusion-factor/Fusion Factor"],
		teamup: cardImages["fusion-factor/fusion-factor-teamup"],
		champions: [
			{
				id: 49,
				name: "Commander",
				reflex: 8,
				power: 1,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["fusion-factor/Commander"]
			},
			{
				id: 50,
				name: "Shamrock",
				reflex: 7,
				power: 0,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["fusion-factor/Shamrock"]
			},
			{
				id: 51,
				name: "Pinpoint",
				reflex: 6,
				power: 3,
				bleed: 3,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["fusion-factor/Pinpoint"]
			},
			{
				id: 52,
				name: "Ricochet",
				reflex: 5,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["fusion-factor/Ricochet"]
			},
			{
				id: 53,
				name: "Artist",
				reflex: 4,
				power: 4,
				bleed: 0,
				shield: 3,
				evade: 0,
				description: "",
				image: cardImages["fusion-factor/Artist"]
			},
			{
				id: 54,
				name: "Skyscraper",
				reflex: 3,
				power: 8,
				bleed: 0,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["fusion-factor/Skyscraper"]
			},
			{
				id: 55,
				name: "Bruiser",
				reflex: 2,
				power: 5,
				bleed: 3,
				shield: 3,
				evade: 0,
				description: "",
				image: cardImages["fusion-factor/Bruiser"]
			},
			{
				id: 56,
				name: "Invincible Cal",
				reflex: 1,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 4,
				description: "",
				image: cardImages["fusion-factor/Invincible Cal"]
			}
		]
	},
	{
		name: "Shadow Trackers",
		color: "yellow",
		background: "rgb(50, 50, 0)",
		image: cardImages["shadow-trackers/yellow"],
		title: cardImages["shadow-trackers/Shadow Trackers"],
		teamup: cardImages["shadow-trackers/shadow-trackers-teamup"],
		champions: [
			{
				id: 57,
				name: "Gryphon",
				reflex: 8,
				power: 4,
				bleed: 3,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["shadow-trackers/Gryphon"]
			},
			{
				id: 58,
				name: "Ranger",
				reflex: 7,
				power: 3,
				bleed: 2,
				shield: 0,
				evade: 1,
				description: "",
				image: cardImages["shadow-trackers/Ranger"]
			},
			{
				id: 59,
				name: "Marksman",
				reflex: 6,
				power: 6,
				bleed: 4,
				shield: 0,
				evade: 0,
				description: "",
				image: cardImages["shadow-trackers/Marksman"]
			},
			{
				id: 60,
				name: "Bald Eagle",
				reflex: 5,
				power: 4,
				bleed: 3,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["shadow-trackers/Bald Eagle"]
			},
			{
				id: 61,
				name: "Mirror",
				reflex: 4,
				power: 2,
				bleed: 0,
				shield: 0,
				evade: 2,
				description: "",
				image: cardImages["shadow-trackers/Mirror"]
			},
			{
				id: 62,
				name: "Thunderclap",
				reflex: 3,
				power: 5,
				bleed: 0,
				shield: 1,
				evade: 1,
				description: "",
				image: cardImages["shadow-trackers/Thunderclap"]
			},
			{
				id: 63,
				name: "Herne the Hunter",
				reflex: 2,
				power: 2,
				bleed: 3,
				shield: 0,
				evade: 3,
				description: "",
				image: cardImages["shadow-trackers/Herne the Hunter"]
			},
			{
				id: 64,
				name: "Trident",
				reflex: 1,
				power: 3,
				bleed: 3,
				shield: 0,
				evade: 1,
				description: "",
				image: cardImages["shadow-trackers/Trident"]
			}
		]
	}
];
