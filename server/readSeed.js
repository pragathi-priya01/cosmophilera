import fs from 'fs';

const content = fs.readFileSync('seed.js', 'utf8');

// Match only names that look like country names or are inside countriesData
// We can use a simple regex matching after 'const countriesData = ['
const startIdx = content.indexOf('const countriesData = [');
const endIdx = content.indexOf('const seedDatabase = async () =>');
const countriesPart = content.slice(startIdx, endIdx);

const matches = [...countriesPart.matchAll(/name:\s*["']([^"']+)["']/g)];
console.log("Country names found in seed.js:", matches.map(m => m[1]));
