const fs = require("node:fs");
const path = require("node:path");

module.exports = function () {
	const imageDir = path.join(
		__dirname,
		"../_files/pages/collection/mail-stamps/imgs/",
	);

	try {
		// read all the imgs
		const files = fs.readdirSync(imageDir);
		return files;
	} catch (error) {
		console.error("Could not read image directory for mail stamps:", error);
		return [];
	}
};
