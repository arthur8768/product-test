/**
 * 认知训练小游戏集
 * 面向轻度认知症老年人的益智康复小游戏
 */

const { ask, pause, delay } = require('./utils');

function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

// ========== 游戏1: 记忆翻牌 ==========
async function memoryCardGame() {
  console.log('\n🃏 【记忆翻牌游戏】');
  console.log('  训练目标：短期记忆、视觉空间记忆\n');
  
  const cards = ['🌸', '🌺', '🌻', '🌹', '🍎', '🍊'];
  const pairs = [...cards, ...cards];
  const shuffled = shuffle(pairs);
  const display = shuffled.map(() => '❓');
  
  let attempts = 0;
  let matched = 0;

  console.log(`  共${cards.length}对卡片，请翻开配对吧！\n`);

  while (matched < cards.length) {
    console.log('  当前牌面:');
    for (let i = 0; i < 6; i++) {
      const row = display.slice(i * 2, (i + 1) * 2);
      console.log(`    [${i * 2 + 1}]${row[0]}  [${i * 2 + 2}]${row[1]}`);
    }
    
    const c1 = await ask(`\n  翻开第一张 (1-${shuffled.length}): `);
    const c2 = await ask('  翻开第二张: ');
    
    const idx1 = parseInt(c1) - 1;
    const idx2 = parseInt(c2) - 1;
    
    if (idx1 === idx2 || idx1 < 0 || idx2 < 0 || idx1 >= shuffled.length || idx2 >= shuffled.length) {
      console.log('  ❌ 请选择两张不同的有效卡片！');
      continue;
    }

    display[idx1] = shuffled[idx1];
    display[idx2] = shuffled[idx2];
    console.log(`\n  你翻开了: ${shuffled[idx1]} 和 ${shuffled[idx2]}`);

    if (shuffled[idx1] === shuffled[idx2]) {
      console.log('  ✅ 配对成功！');
      matched++;
      attempts++;
    } else {
      console.log('  ❌ 不匹配，请记住位置...');
      await delay(1500);
      display[idx1] = '❓';
      display[idx2] = '❓';
      attempts++;
    }
    console.log();
  }

  const score = Math.max(0, 10 - (attempts - cards.length));
  console.log(`\n  🎉 完成！共翻了 ${attempts} 次，得分: ${score}/10`);
  return { name: '记忆翻牌', score, maxScore: 10 };
}

// ========== 游戏2: 数字接龙 ==========
async function numberChainGame() {
  console.log('\n🔢 【数字接龙游戏】');
  console.log('  训练目标：工作记忆、心算能力、注意力\n');

  let score = 0;
  const rounds = 5;

  for (let r = 1; r <= rounds; r++) {
    const num1 = randomInt(10, 99);
    const num2 = randomInt(1, 20);
    const ops = ['+', '-'];
    const op = ops[randomInt(0, ops.length - 1)];

    let correct, question;
    
    if (op === '+') {
      correct = num1 + num2;
      question = `${num1} + ${num2} = ?`;
    } else {
      correct = num1 - num2;
      question = `${num1} - ${num2} = ?`;
    }

    // Every 3rd round is multiplication
    if (r % 3 === 0) {
      const a = randomInt(2, 9);
      const b = randomInt(2, 9);
      correct = a * b;
      question = `${a} × ${b} = ?`;
    }

    console.log(`  第 ${r}/${rounds} 轮`);
    const startTime = Date.now();
    const answer = await ask(`  ${question} `);
    const elapsed = (Date.now() - startTime) / 1000;

    if (parseInt(answer) === correct) {
      const timeBonus = elapsed < 5 ? 2 : elapsed < 10 ? 1 : 0;
      score += 2 + timeBonus;
      console.log(`  ✅ 正确！${timeBonus > 0 ? '速度加分: +' + timeBonus : ''}`);
    } else {
      console.log(`  ❌ 答案是 ${correct}`);
    }
    console.log();
  }

  const finalScore = Math.min(score, 10);
  console.log(`  得分: ${finalScore}/10`);
  return { name: '数字接龙', score: finalScore, maxScore: 10 };
}

// ========== 游戏3: 词语接龙 ==========
async function wordChainGame() {
  console.log('\n📝 【词语接龙游戏】');
  console.log('  训练目标：语言流畅性、词汇提取、反应速度\n');

  const hints = {
    '果': ['果树', '果汁', '果园', '果冻', '果仁'],
    '树': ['树木', '树叶', '树干', '树枝', '树林'],
    '木': ['木头', '木板', '木材', '木马', '木偶'],
    '头': ['头发', '头脑', '头痛', '头疼', '头盔'],
    '发': ['发现', '发明', '发生', '发言', '发展'],
    '布': ['布料', '布置', '布料', '布匹', '布局']
  };

  let score = 0;
  const rounds = 5;
  let currentWord = '苹果';

  console.log(`  起始词: ${currentWord}\n`);

  for (let r = 1; r <= rounds; r++) {
    const lastChar = currentWord[currentWord.length - 1];
    console.log(`  第 ${r}/${rounds} 轮`);
    const answer = await ask(`  请以"${lastChar}"开头说一个词: `);
    
    if (answer.startsWith(lastChar) && answer.length >= 2) {
      score += 2;
      currentWord = answer;
      console.log(`  ✅ 很好！`);
    } else {
      console.log(`  ❌ 需要以"${lastChar}"开头，且至少2个字`);
      console.log(`  提示: 可以试试 ${hints[lastChar]?.join('、') || '...'}\n`);
    }
  }

  const finalScore = Math.min(score, 10);
  console.log(`  得分: ${finalScore}/10`);
  return { name: '词语接龙', score: finalScore, maxScore: 10 };
}

// ========== 游戏4: 找规律 ==========
async function findDifferenceGame() {
  console.log('\n🔍 【找规律游戏】');
  console.log('  训练目标：模式识别、注意力、逻辑推理\n');

  let score = 0;
  const rounds = 5;

  const patterns = [
    { seq: '1, 3, 5, 7, ?', answer: '9', hint: '每次加2' },
    { seq: '2, 4, 8, 16, ?', answer: '32', hint: '每次乘以2' },
    { seq: '甲, 乙, 丙, 丁, ?', answer: '戊', hint: '天干顺序' },
    { seq: '子, 丑, 寅, 卯, ?', answer: '辰', hint: '地支顺序' },
    { seq: '3, 6, 9, 12, ?', answer: '15', hint: '每次加3' },
    { seq: '100, 90, 80, 70, ?', answer: '60', hint: '每次减10' },
    { seq: '一, 二, 三, 四, ?', answer: '五', hint: '数字顺序' },
    { seq: '东, 南, 西, ?', answer: '北', hint: '方向顺序' }
  ];

  const selectedPatterns = shuffle(patterns).slice(0, rounds);

  for (let r = 0; r < rounds; r++) {
    const p = selectedPatterns[r];
    console.log(`\n  第 ${r + 1}/${rounds} 轮`);
    console.log(`  请找出规律并填出下一个: ${p.seq}`);
    const answer = await ask('  您的答案: ');
    
    if (answer.includes(p.answer)) {
      score += 2;
      console.log('  ✅ 正确！');
    } else {
      console.log(`  ❌ 答案是 ${p.answer}（${p.hint}）`);
    }
  }

  const finalScore = Math.min(score, 10);
  console.log(`\n  得分: ${finalScore}/10`);
  return { name: '找规律', score: finalScore, maxScore: 10 };
}

// ========== 游戏5: 颜色与文字冲突 ==========
async function stroopGame() {
  console.log('\n🎨 【颜色-文字挑战】');
  console.log('  训练目标：抑制控制、注意力、执行功能\n');
  console.log('  规则：我会说出一种颜色，请快速说出对应的数字');
  console.log('  红色=1, 蓝色=2, 绿色=3, 黄色=4, 白色=5\n');

  const colors = [
    { name: '红色', code: 1 },
    { name: '蓝色', code: 2 },
    { name: '绿色', code: 3 },
    { name: '黄色', code: 4 },
    { name: '白色', code: 5 }
  ];

  let score = 0;
  const rounds = 5;

  for (let r = 0; r < rounds; r++) {
    // Pick a color to ask about (sometimes with a conflicting text)
    const display = colors[randomInt(0, colors.length - 1)];
    let text = colors[randomInt(0, colors.length - 1)];
    // 50% chance to create Stroop conflict
    if (Math.random() > 0.5) {
      text = colors.filter(c => c.code !== display.code)[randomInt(0, colors.length - 2)];
    }

    console.log(`  第 ${r + 1}/${rounds} 轮`);
    console.log(`  文字显示的是「${text.name}」`);
    console.log(`  但我想问的颜色是「${display.name}」`);
    
    const startTime = Date.now();
    const answer = await ask(`  「${display.name}」对应的数字是: `);
    const elapsed = (Date.now() - startTime) / 1000;

    if (parseInt(answer) === display.code) {
      const timeBonus = elapsed < 3 ? 1 : 0;
      score += 2 + timeBonus;
      console.log(`  ✅ 正确！${timeBonus ? '速度加分' : ''}`);
    } else {
      console.log(`  ❌ 正确答案是 ${display.code}`);
    }
    console.log();
  }

  const finalScore = Math.min(score, 10);
  console.log(`  得分: ${finalScore}/10`);
  return { name: '颜色挑战', score: finalScore, maxScore: 10 };
}

// ========== 主游戏流程 ==========
async function runTrainingGames() {
  console.log('\n' + '='.repeat(50));
  console.log('  🎮 认知训练小游戏');
  console.log('='.repeat(50));
  console.log('\n共5个小游戏，每个游戏满分10分。');
  console.log('游戏难度适中，适合日常认知康复训练。');
  await pause('按回车键开始...');

  const games = [
    memoryCardGame,
    numberChainGame,
    wordChainGame,
    findDifferenceGame,
    stroopGame
  ];

  const results = [];

  for (let i = 0; i < games.length; i++) {
    const game = games[i];
    const result = await game();
    results.push(result);
    if (i < games.length - 1) {
      await pause('休息一下，按回车继续下一题...');
    }
  }

  const totalScore = results.reduce((sum, r) => sum + r.score, 0);
  const maxTotal = results.reduce((sum, r) => sum + r.maxScore, 0);

  return { games: results, totalScore, maxTotal };
}

function printGameReport(gameResults) {
  console.log('\n' + '='.repeat(50));
  console.log('  🎮 游戏训练报告');
  console.log('='.repeat(50));
  
  console.log('\n  各游戏得分:');
  for (const g of gameResults.games) {
    const bar = '█'.repeat(g.score) + '░'.repeat(g.maxScore - g.score);
    console.log(`    ${g.name}: [${bar}] ${g.score}/${g.maxScore}`);
  }
  
  const pct = Math.round((gameResults.totalScore / gameResults.maxTotal) * 100);
  console.log(`\n  总分: ${gameResults.totalScore}/${gameResults.maxTotal} (${pct}%)`);
  
  if (pct >= 80) {
    console.log('  🌟 表现优秀！认知反应敏捷。');
  } else if (pct >= 60) {
    console.log('  👍 表现良好，继续保持。');
  } else if (pct >= 40) {
    console.log('  💪 表现一般，建议多做训练。');
  } else {
    console.log('  🫂 需要加强训练，不要灰心！');
  }
  console.log();
}

module.exports = {
  runTrainingGames,
  printGameReport
};
