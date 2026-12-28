const fs = require("node:fs");
const path = require("node:path");

module.exports = function () {
	const imageDir = path.join(
		__dirname,
		"../_files/pages/collection/mail-stamps/imgs/",
	);

	try {
		// Read all files in the directory
		const files = fs.readdirSync(imageDir);

		// Filter out non-image files (keeping only common formats)
		const imageExtensions = /\.(png|jpg|jpeg|webp|gif|svg)$/i;
		return files.filter((file) => imageExtensions.test(file));
	} catch (error) {
		console.error("Could not read image directory:", error);
		return [];
	}
};
