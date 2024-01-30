import fs from 'fs';
import path from 'path';
import getConfig from '../../util/getConfig.js';
import { CONSTANTS } from '../../lib/helpers.js';
import readCsvFile from '../../util/readCsvFile.js';
import error from '../../lib/log/debuger.js';

export const loadCsvTranslationFiles = async function loadCsvTranslationFiles() {
  try {
    const language = getConfig(env,'shop.language', 'en');
    const folderPath = path.resolve(
      CONSTANTS.ROOTPATH,
      'translations',
      language
    );

    // Check if path exists
    if (!fs.existsSync(folderPath)) {
      return {};
    }

    const results = {};

    const files = await fs.promises.readdir(folderPath);
    const csvFiles = files.filter((file) => path.extname(file) === '.csv');
    const filePromises = csvFiles.map((file) => {
      const filePath = path.join(folderPath, file);
      return readCsvFile(filePath);
    });

    const fileDataList = await Promise.all(filePromises);

    // eslint-disable-next-line no-restricted-syntax
    for (const fileData of fileDataList) {
      // eslint-disable-next-line no-restricted-syntax
      for (const [key, value] of Object.entries(fileData)) {
        results[key] = value;
      }
    }

    return results;
  } catch (err) {
    error(err);
    return {};
  }
};
