import fs from 'fs';

const content = fs.readFileSync('seed.js', 'utf8');

const countriesStart = content.indexOf('const countriesData = [');
const seedDatabaseStart = content.indexOf('const seedDatabase = async () =>');

const countriesCode = content.slice(countriesStart, seedDatabaseStart).trim();

const seedDataContent = `// Seeding Data for Cosmophilera
// This file is auto-extracted from seed.js for reuse in both in-memory DB fallback and direct seeding.

${countriesCode}

export { countriesData };
`;

fs.writeFileSync('config/seedData.js', seedDataContent, 'utf8');
console.log("Successfully extracted seed data to config/seedData.js!");
