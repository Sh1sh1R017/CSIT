const fs = require('fs');

const g1 = require('./answers/group1_ncc.cjs');
const g2 = require('./answers/group2_se.cjs');
const g3 = require('./answers/group3_cdc.cjs');
const g4 = require('./answers/group4_tw.cjs');
const g5 = require('./answers/group5_broken_imgs_fix.cjs');

const allAnswers = { ...g1, ...g2, ...g3, ...g4, ...g5 };

function replaceBalancedMacro(input, macroName, replacer) {
  const token = `\\${macroName}{`;
  let out = '';
  let i = 0;
  while (i < input.length) {
    const idx = input.indexOf(token, i);
    if (idx === -1) {
      out += input.slice(i);
      break;
    }
    out += input.slice(i, idx);
    let pos = idx + token.length;
    let depth = 1;
    while (pos < input.length && depth > 0) {
      if (input[pos] === '\\' && pos + 1 < input.length && (input[pos + 1] === '{' || input[pos + 1] === '}' || input[pos + 1] === '\\')) {
        pos += 2;
        continue;
      }
      if (input[pos] === '{') depth++;
      else if (input[pos] === '}') depth--;
      pos++;
    }
    if (depth === 0) {
      const inner = input.slice(idx + token.length, pos - 1);
      out += replacer(inner);
      i = pos;
    } else {
      out += token;
      i = idx + token.length;
    }
  }
  return out;
}

function formatLatexExpression(expr) {
  let s = expr.trim();
  // Protect literal terminal '$' symbol inside \{ ... \$ ... \} or $
  s = s.replace(/\\\$/g, '&#36;');
  // Unwrap nested \mathbf{...}, \text{...}, and \frac{...}{...}
  for (let pass = 0; pass < 4; pass++) {
    s = replaceBalancedMacro(s, 'text', inner => inner);
    s = replaceBalancedMacro(s, 'mathbf', inner => `<strong>${inner}</strong>`);
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1) / ($2)');
  }
  s = s
    .replace(/\\varepsilon/g, 'ε')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\emptyset/g, '∅')
    .replace(/\\setminus/g, '∖')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\implies/g, '⇒')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\xrightarrow\{([^{}]*)\}/g, '—[$1]→')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\to\b/g, '→')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '•')
    .replace(/\\gtrdot/g, '⋗')
    .replace(/\\lessdot/g, '⋖')
    .replace(/\\mid/g, '|')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .replace(/\\bmod\b/g, 'mod')
    .replace(/\\in\b/g, '∈')
    .replace(/\\le\b/g, '≤')
    .replace(/\\ge\b/g, '≥')
    .replace(/\\dots/g, '…')
    .replace(/\\log_\{?(\d+)\}?/g, 'log<sub>$1</sub>')
    .replace(/\\log\b/g, 'log')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}');

  // Superscripts & subscripts (braced then single char)
  s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
  s = s.replace(/\^([A-Za-z0-9+*])/g, '<sup>$1</sup>');
  s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
  s = s.replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>');

  return s;
}

function cleanLatexFromHtml(html) {
  if (!html) return html;
  const codeBlocks = [];
  let out = html.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, match => {
    const token = `__CODE_BLOCK_${codeBlocks.length}__`;
    codeBlocks.push(match);
    return token;
  });
  out = out.replace(/\\\$/g, '__ESCAPED_DOLLAR__');
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner) => {
    return `<span class="math-inline-block">${formatLatexExpression(inner.replace(/__ESCAPED_DOLLAR__/g, '\\$'))}</span>`;
  });
  out = out.replace(/\$([^$\n<>]+?)\$/g, (_, inner) => {
    return formatLatexExpression(inner.replace(/__ESCAPED_DOLLAR__/g, '\\$'));
  });
  out = out.replace(/__ESCAPED_DOLLAR__/g, '$');
  out = out.replace(/__CODE_BLOCK_(\d+)__/g, (_, idx) => codeBlocks[Number(idx)]);
  return out;
}

console.log('Total prepared answers in modules:', Object.keys(allAnswers).length);

const missing = JSON.parse(fs.readFileSync('missing_questions.json', 'utf8'));
console.log('Total questions that were missing:', missing.length);

let missingCoverage = 0;
missing.forEach(m => {
  if (!allAnswers[m.qId]) {
    console.error('MISSING ANSWER FOR ID:', m.qId, m.paperId, 'Q' + m.number, m.text.slice(0, 50));
    missingCoverage++;
  }
});

if (missingCoverage > 0) {
  console.error('FATAL: Some questions lack an answer module!');
  process.exit(1);
}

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
          q.answerHtml = cleanLatexFromHtml(ans.answerHtml);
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

let totalQuestions = 0, withAns = 0, withoutAns = 0, remainingLatex = 0;
for (const paper of portalData.questionBankPapers) {
  for (const sec of paper.sections || []) {
    for (const q of sec.questions || []) {
      totalQuestions++;
      if (q.hasAnswer && q.answerText && q.answerText.trim().length > 20) withAns++;
      else withoutAns++;

      if (q.answerHtml && q.answerHtml.includes('tu-model-answer')) {
        if (/\\(text|mathbf|frac|varepsilon|Rightarrow|implies|to\b|times|approx|gtrdot|lessdot)/.test(q.answerHtml) || /\$\$/.test(q.answerHtml)) {
          remainingLatex++;
          console.warn('Remaining LaTeX in:', paper.id, q.id);
        }
      }
    }
  }
}

console.log('VERIFICATION RESULTS:');
console.log('Total Questions:', totalQuestions);
console.log('Questions With Answer:', withAns);
console.log('Questions Without Answer:', withoutAns);
console.log('Remaining unparsed LaTeX commands in model answers:', remainingLatex);
