const fs = require("node:fs");
const path = require("node:path");

module.exports = function () {
	const photobook_path = "../_files/pages/photobook/imgs/";
	const imageDir = path.join(__dirname, photobook_path);
	const unit = ["b", "kb", "mb", "gb"];
	let picsArray = [];

	try {
		// read files
		const files = fs.readdirSync(imageDir);

		// loop through each pic
		files.forEach((pic) => {
			const stats = fs.statSync(`${__dirname}/${photobook_path}${pic}`);
			let currentSize = stats.size;
			let currentUnit = 0;

			// while loop to determine the sizing unit
			while (currentSize > 1024) {
				currentSize = currentSize / 1024;
				currentUnit++;
			}

			// and push it to the array
			picsArray.push({
				path: `${pic}`,
				size: `${currentSize.toFixed(2)} ${unit[currentUnit]}`,
			});
		});
		return picsArray;
	} catch (error) {
		console.error(
			"Could not read the image directory for the photobook:",
			error,
		);
		return [];
	}
};
