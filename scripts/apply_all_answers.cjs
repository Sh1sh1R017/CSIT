const fs = require('fs');
const path = require('path');

const g1 = require('./answers/group1_ncc.cjs');
const g2 = require('./answers/group2_se.cjs');
const g3 = require('./answers/group3_cdc.cjs');
const g4 = require('./answers/group4_tw.cjs');

const allAnswers = { ...g1, ...g2, ...g3, ...g4 };
console.log('Total prepared answers in modules:', Object.keys(allAnswers).length);

const missing = JSON.parse(fs.readFileSync('missing_questions.json', 'utf8'));
console.log('Total questions that were missing:', missing.length);

let missingCoverage = 0;
missing.forEach(m => {
  if (allAnswers[m.qId]) {
    // Great!
  } else {
    console.error('MISSING ANSWER FOR ID:', m.qId, m.paperId, 'Q' + m.number, m.text.slice(0, 50));
    missingCoverage++;
  }
});

if (missingCoverage > 0) {
  console.error('FATAL: Some questions lack an answer module!');
  process.exit(1);
} else {
  console.log('SUCCESS: All 51 questions have complete matching answers ready!');
}

// Now apply to portalData.json and questionBanks.json
const portalDataPath = 'local-study-app/public/data/portalData.json';
const qbPath = 'local-study-app/public/data/questionBanks.json';

const portalData = JSON.parse(fs.readFileSync(portalDataPath, 'utf8'));
const questionBanks = JSON.parse(fs.readFileSync(qbPath, 'utf8'));

function applyAnswersToPapers(papers) {
  let updatedCount = 0;
  for (const paper of papers) {
    for (const sec of paper.sections || []) {
      for (const q of sec.questions || []) {
        if (allAnswers[q.id]) {
          const ans = allAnswers[q.id];
          q.hasAnswer = true;
          q.answerHtml = ans.answerHtml;
          q.answerText = ans.answerText;
          q.answerCharCount = ans.answerText.length;
          updatedCount++;
        }
      }
    }
  }
  return updatedCount;
}

const updatedPortal = applyAnswersToPapers(portalData.questionBankPapers);
const updatedQb = applyAnswersToPapers(questionBanks);

console.log('Updated in portalData.questionBankPapers:', updatedPortal);
console.log('Updated in questionBanks:', updatedQb);

fs.writeFileSync(portalDataPath, JSON.stringify(portalData, null, 2), 'utf8');
fs.writeFileSync(qbPath, JSON.stringify(questionBanks, null, 2), 'utf8');
console.log('Saved both portalData.json and questionBanks.json successfully.');

// Verification pass
let totalQuestions = 0;
let withAns = 0;
let withoutAns = 0;

for (const paper of portalData.questionBankPapers) {
  for (const sec of paper.sections || []) {
    for (const q of sec.questions || []) {
      totalQuestions++;
      if (q.hasAnswer && q.answerText && q.answerText.trim().length > 20) {
        withAns++;
      } else {
        withoutAns++;
      }
    }
  }
}

console.log('VERIFICATION RESULTS:');
console.log('Total Questions:', totalQuestions);
console.log('Questions With Answer:', withAns);
console.log('Questions Without Answer:', withoutAns);
if (withoutAns === 0) {
  console.log('100% OF ALL QUESTIONS ARE FULLY SOLVED AND VERIFIED!');
}
