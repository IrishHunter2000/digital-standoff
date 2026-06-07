const imageModules = import.meta.glob(
	"../assets/champions/**/*.{png,jpg,jpeg,webp}",
	{
		eager: true,
	}
);

export const cardImages: Record<
	string,
	string
> = {};

Object.entries(imageModules).forEach(
	([path, module]) => {
		const parts = path.split("/");

		const team =
			parts[parts.length - 2];

		const fileName = parts[
			parts.length - 1
		]
			.split(".")[0];

		const key =
			`${team}/${fileName}`;

		cardImages[key] = (
			module as {
				default: string;
			}
		).default;
	}
);