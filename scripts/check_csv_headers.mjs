import fs from 'fs';
import readline from 'readline';

async function main() {
  const fileStream = fs.createReadStream('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/scorecard/Most-Recent-Cohorts-Institution.csv');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  for await (const line of rl) {
    const headers = line.split(',');
    console.log('Total headers:', headers.length);
    const searchCols = ['UNITID', 'INSTNM', 'CITY', 'STABBR', 'ADM_RATE', 'SATVR25', 'SATVR75', 'SATMT25', 'SATMT75', 'ACTCM25', 'ACTCM75', 'NPT4_PUB', 'NPT4_PRIV', 'TUITIONFEE_IN', 'TUITIONFEE_OUT', 'UGDS'];
    searchCols.forEach(col => {
      console.log(col, '-> index:', headers.indexOf(col));
    });
    break;
  }
}
main();
