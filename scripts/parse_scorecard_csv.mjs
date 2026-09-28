// scripts/parse_scorecard_csv.mjs
import fs from 'fs';
import readline from 'readline';

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

async function main() {
  const fileStream = fs.createReadStream('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/scorecard/Most-Recent-Cohorts-Institution.csv');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  let headerIndices = {};
  let rowCount = 0;
  const institutions = [];

  for await (const line of rl) {
    if (rowCount === 0) {
      const headers = parseCSVLine(line);
      const cols = ['UNITID', 'INSTNM', 'CITY', 'STABBR', 'ADM_RATE', 'SATVR25', 'SATVR75', 'SATMT25', 'SATMT75', 'ACTCM25', 'ACTCM75', 'NPT4_PUB', 'NPT4_PRIV', 'TUITIONFEE_IN', 'TUITIONFEE_OUT', 'UGDS'];
      cols.forEach(c => {
        headerIndices[c] = headers.indexOf(c);
      });
      rowCount++;
      continue;
    }

    rowCount++;
    const row = parseCSVLine(line);
    const inst = {
      unitid: row[headerIndices.UNITID],
      name: row[headerIndices.INSTNM],
      city: row[headerIndices.CITY],
      state: row[headerIndices.STABBR],
      admRate: row[headerIndices.ADM_RATE] ? parseFloat(row[headerIndices.ADM_RATE]) : null,
      satVR25: row[headerIndices.SATVR25] ? parseInt(row[headerIndices.SATVR25], 10) : null,
      satVR75: row[headerIndices.SATVR75] ? parseInt(row[headerIndices.SATVR75], 10) : null,
      satMT25: row[headerIndices.SATMT25] ? parseInt(row[headerIndices.SATMT25], 10) : null,
      satMT75: row[headerIndices.SATMT75] ? parseInt(row[headerIndices.SATMT75], 10) : null,
      act25: row[headerIndices.ACTCM25] ? parseInt(row[headerIndices.ACTCM25], 10) : null,
      act75: row[headerIndices.ACTCM75] ? parseInt(row[headerIndices.ACTCM75], 10) : null,
      netPub: row[headerIndices.NPT4_PUB] ? parseInt(row[headerIndices.NPT4_PUB], 10) : null,
      netPriv: row[headerIndices.NPT4_PRIV] ? parseInt(row[headerIndices.NPT4_PRIV], 10) : null,
      tuitionIn: row[headerIndices.TUITIONFEE_IN] ? parseInt(row[headerIndices.TUITIONFEE_IN], 10) : null,
      tuitionOut: row[headerIndices.TUITIONFEE_OUT] ? parseInt(row[headerIndices.TUITIONFEE_OUT], 10) : null,
      ugds: row[headerIndices.UGDS] ? parseInt(row[headerIndices.UGDS], 10) : null
    };

    if (inst.name && inst.state) {
      institutions.push(inst);
    }
  }

  console.log('Parsed', institutions.length, 'institutions from CSV.');
  fs.writeFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/scorecard_parsed.json', JSON.stringify(institutions, null, 2));
  console.log('Saved to scratch/scorecard_parsed.json');
}

main();
