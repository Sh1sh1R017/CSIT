const fs = require('fs');
const portalData = JSON.parse(fs.readFileSync('local-study-app/public/data/portalData.json', 'utf8'));

const missing = [];
for (const paper of portalData.questionBankPapers) {
  for (const sec of paper.sections || []) {
    for (const q of sec.questions || []) {
      const hasRealAns = q.hasAnswer && q.answerText && q.answerText.trim().length > 20 && !q.answerText.toLowerCase().includes('answer not available');
      if (!hasRealAns) {
        missing.push({
          paperId: paper.id,
          subjectCode: paper.subjectCode,
          subjectName: paper.subjectName,
          year: paper.year,
          qId: q.id,
          number: q.number,
          marks: q.marks,
          text: q.text
        });
      }
    }
  }
}

fs.writeFileSync('missing_questions.json', JSON.stringify(missing, null, 2), 'utf8');
console.log('Saved', missing.length, 'missing questions to missing_questions.json');
missing.forEach((m, idx) => {
  console.log('[' + (idx + 1) + '] [' + m.subjectCode + '] ' + m.paperId + ' Q' + m.number + ' (' + m.marks + '): ' + m.text.replace(/\n/g, ' ').slice(0, 110));
});
