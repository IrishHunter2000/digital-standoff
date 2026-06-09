export function randomInt(min: number, max: number) {
	const range = max - min + 1;

	const random = crypto.getRandomValues(new Uint32Array(1))[0];

	return (min + (random % range));
}

export function randomIndex(length: number) {
	return randomInt(0, length - 1);
}

export function coinFlip() {
	return randomInt(0, 1);
}

export function randomChoice<T>(array: T[]) {
	return array[randomIndex(array.length)];
}