/**
 * MoCA (蒙特利尔认知评估) 30题简化版
 * 注意：这是基于MoCA认知领域的自编简化评估工具，非官方正式版MoCA量表。
 * 官方MoCA为受版权保护的标准化量表，请前往 https://www.mocatest.org/ 获取正版授权。
 * 
 * 评分标准：0-30分
 *   ≥26分：认知功能正常
 *   18-25分：轻度认知障碍 (MCI)
 *   <18分：可能存在中重度认知障碍，建议就医
 */

const { ask, pause } = require('./utils');

// ========== 第一部分：视空间与执行功能 (5分) ==========
async function visuospatialQuestions() {
  console.log('\n📐 【视空间与执行功能】共5题\n');
  let score = 0;

  console.log('1/5 画钟测试（简化）');
  console.log('   请想象一个圆形时钟，如果现在是11点10分，');
  console.log('   时针和分针大致指向什么位置？');
  console.log('   A. 时针在11，分针在2');
  console.log('   B. 时针在11和12之间，分针在2');
  console.log('   C. 时针在12，分针在2');
  const a1 = await ask('   请选择 (A/B/C): ');
  if (a1.toUpperCase() === 'B') score++;

  console.log('\n2/5 如果您面向北方，您的右手边是什么方向？');
  console.log('   A. 东  B. 南  C. 西  D. 北');
  const a2 = await ask('   请选择 (A/B/C/D): ');
  if (a2.toUpperCase() === 'A') score++;

  console.log('\n3/5 一个正方形有几条边？');
  console.log('   A. 3条  B. 4条  C. 5条  D. 6条');
  const a3 = await ask('   请选择 (A/B/C/D): ');
  if (a3.toUpperCase() === 'B') score++;

  console.log('\n4/5 如果一个杯子在桌子的上面，桌子在杯子的什么位置？');
  console.log('   A. 上面  B. 下面  C. 旁边  D. 里面');
  const a4 = await ask('   请选择 (A/B/C/D): ');
  if (a4.toUpperCase() === 'B') score++;

  console.log('\n5/5 请说出这个序列的下一个数字：2, 4, 6, 8, ?');
  console.log('   A. 9  B. 10  C. 11  D. 12');
  const a5 = await ask('   请选择 (A/B/C/D): ');
  if (a5.toUpperCase() === 'B') score++;

  return score;
}

// ========== 第二部分：命名 (3分) ==========
async function namingQuestions() {
  console.log('\n🏷️ 【命名能力】共3题\n');
  let score = 0;

  const animals = [
    { desc: '一种家养动物，会"喵喵"叫，喜欢吃鱼', answer: ['猫', '貓咪', '小猫', '貓'] },
    { desc: '一种水果，外皮是黄色的，形状弯弯的', answer: ['香蕉'] },
    { desc: '一种昆虫，有翅膀，会采花蜜，颜色很漂亮', answer: ['蝴蝶'] }
  ];

  for (let i = 0; i < animals.length; i++) {
    console.log(`${i + 1}/3 请根据描述猜一种事物：${animals[i].desc}`);
    const ans = await ask('   您的答案是: ');
    if (animals[i].answer.some(a => ans.includes(a))) score++;
  }

  return score;
}

// ========== 第三部分：记忆 (5分) ==========
async function memoryQuestions() {
  console.log('\n🧠 【记忆力】共5题\n');
  
  const words = ['火车', '红色', '花园', '快乐', '苹果'];
  console.log('请先记住以下5个词语（30秒后提问）：');
  words.forEach((w, i) => console.log(`   ${i + 1}. ${w}`));
  
  console.log('\n--- 干扰任务 ---');
  console.log('请在心中从100开始，每次减7，说出前3个数字：');
  const m1 = await ask('   第一个数字（100-7）: ');
  const m2 = await ask('   第二个数字: ');
  const m3 = await ask('   第三个数字: ');
  
  let calcScore = 0;
  if (parseInt(m1) === 93) calcScore++;
  if (parseInt(m2) === 86) calcScore++;
  if (parseInt(m3) === 79) calcScore++;

  console.log('\n现在请回忆刚才让您记住的5个词语：');
  let memoryScore = 0;
  for (let i = 0; i < words.length; i++) {
    const ans = await ask(`   第${i + 1}个词是: `);
    if (words.some(w => ans.includes(w))) memoryScore++;
  }

  return calcScore + memoryScore;
}

// ========== 第四部分：注意力 (6分) ==========
async function attentionQuestions() {
  console.log('\n👁️ 【注意力】共6题\n');
  let score = 0;

  console.log('1/6 请重复我说的数字：5, 8, 2');
  const a1 = await ask('   您重复的是: ');
  if (a1.replace(/[,，\s]/g, '') === '582') score++;

  console.log('\n2/6 请把下面数字倒着说出来：3, 7, 1');
  const a2 = await ask('   倒序是: ');
  if (a2.replace(/[,，\s]/g, '') === '173') score++;

  console.log('\n3/6 请数一下下面这个英文句子中有几个字母"a"：');
  console.log('   "The cat sat on a mat and ate a rat"');
  const a3 = await ask('   字母a出现了几次: ');
  if (parseInt(a3) === 5) score++;

  console.log('\n4/6 从20开始，每次减3，请说出第3个数字：');
  const a4 = await ask('   第3个数字是: ');
  if (parseInt(a4) === 11) score++;

  console.log('\n5/6 请快速回答：下面一行数字中，哪个数字最大？');
  console.log('   47, 23, 89, 56, 31');
  const a5 = await ask('   最大的数字是: ');
  if (parseInt(a5) === 89) score++;

  console.log('\n6/6 请说出下面句子中"不"字出现了几次：');
  console.log('   "今天不下雨，明天不一定不下雨"');
  const a6 = await ask('   "不"出现了几次: ');
  if (parseInt(a6) === 3) score++;

  return score;
}

// ========== 第五部分：语言 (3分) ==========
async function languageQuestions() {
  console.log('\n🗣️ 【语言能力】共3题\n');
  let score = 0;

  console.log('1/3 请在10秒内尽可能多地说出动物的名字（用逗号分隔）：');
  const a1 = await ask('   您想到的动物: ');
  const animals1 = a1.split(/[,，\s]+/).filter(a => a.length > 0);
  if (animals1.length >= 5) score++;
  else if (animals1.length >= 3) score += 0.5;

  console.log('\n2/3 "小明把伞借给了小红"——谁现在有伞？');
  console.log('   A. 小明  B. 小红  C. 两个人都有  D. 不确定');
  const a2 = await ask('   请选择 (A/B/C/D): ');
  if (a2.toUpperCase() === 'B') score++;

  console.log('\n3/3 "画蛇添足"这个成语是什么意思？');
  console.log('   A. 画得很好  B. 做了多余的事  C. 很努力  D. 很有创意');
  const a3 = await ask('   请选择 (A/B/C/D): ');
  if (a3.toUpperCase() === 'B') score++;

  return Math.min(score, 3);
}

// ========== 第六部分：抽象推理 (2分) ==========
async function abstractionQuestions() {
  console.log('\n💡 【抽象推理】共2题\n');
  let score = 0;

  console.log('1/2 "香蕉"和"苹果"有什么共同点？');
  console.log('   A. 都是水果  B. 都是红色  C. 都很贵  D. 都是蔬菜');
  const a1 = await ask('   请选择 (A/B/C/D): ');
  if (a1.toUpperCase() === 'A') score++;

  console.log('\n2/2 "汽车"和"自行车"有什么共同点？');
  console.log('   A. 都有轮子，都能代步  B. 都需要加油  C. 都很快  D. 都很贵');
  const a2 = await ask('   请选择 (A/B/C/D): ');
  if (a2.toUpperCase() === 'A') score++;

  return score;
}

// ========== 第七部分：延迟回忆 (5分) ==========
async function delayedRecallQuestions(originalWords) {
  console.log('\n🔙 【延迟回忆】共5题\n');
  console.log('请回忆之前让您记住的5个词语：');
  
  let score = 0;
  for (let i = 0; i < originalWords.length; i++) {
    const ans = await ask(`   第${i + 1}个词是: `);
    if (originalWords.some(w => ans.includes(w))) score++;
  }

  return score;
}

// ========== 第八部分：定向力 (6分) ==========
async function orientationQuestions() {
  console.log('\n📍 【定向力】共6题\n');
  let score = 0;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const date = now.getDate();
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const dayOfWeek = weekdays[now.getDay()];

  console.log('1/6 今年是哪一年？');
  const a1 = await ask('   您的回答: ');
  if (parseInt(a1) === year) score++;

  console.log('\n2/6 现在是几月份？');
  const a2 = await ask('   您的回答: ');
  if (parseInt(a2) === month) score++;

  console.log('\n3/6 今天是几号？');
  const a3 = await ask('   您的回答: ');
  if (parseInt(a3) === date) score++;

  console.log(`\n4/6 今天是星期几？`);
  const a4 = await ask('   您的回答: ');
  if (a4.includes(dayOfWeek)) score++;

  console.log('\n5/6 我们现在在哪个城市？');
  const a5 = await ask('   您的回答: ');
  if (a5.length > 0) score++;

  console.log('\n6/6 我们现在在哪个省份？');
  const a6 = await ask('   您的回答: ');
  if (a6.length > 0) score++;

  return score;
}

// ========== 主评估流程 ==========
async function runMoCAAssessment(label = '认知评估') {
  console.log('\n' + '='.repeat(50));
  console.log(`  🧩 ${label} (MoCA 简化版 30题)`);
  console.log('='.repeat(50));
  console.log('\n本评估共30题，分为8个认知维度。');
  console.log('请放松，按照第一感觉回答即可。');
  await pause('按回车键开始...');

  let totalScore = 0;
  const results = {};

  const originalWords = ['火车', '红色', '花园', '快乐', '苹果'];

  console.log('\n--- 第一部分 ---');
  results.visuospatial = await visuospatialQuestions();
  totalScore += results.visuospatial;

  console.log('\n--- 第二部分 ---');
  results.naming = await namingQuestions();
  totalScore += results.naming;

  console.log('\n--- 第三部分 ---');
  results.memory = await memoryQuestions();
  totalScore += results.memory;

  console.log('\n--- 第四部分 ---');
  results.attention = await attentionQuestions();
  totalScore += results.attention;

  console.log('\n--- 第五部分 ---');
  results.language = await languageQuestions();
  totalScore += results.language;

  console.log('\n--- 第六部分 ---');
  results.abstraction = await abstractionQuestions();
  totalScore += results.abstraction;

  console.log('\n--- 第七部分：延迟回忆 ---');
  results.delayedRecall = await delayedRecallQuestions(originalWords);
  totalScore += results.delayedRecall;

  console.log('\n--- 第八部分 ---');
  results.orientation = await orientationQuestions();
  totalScore += results.orientation;

  return { totalScore, results };
}

function interpretScore(score) {
  if (score >= 26) {
    return { level: '正常', emoji: '✅', description: '认知功能正常，继续保持日常锻炼。' };
  } else if (score >= 18) {
    return { level: '轻度认知障碍', emoji: '⚠️', description: '可能存在轻度认知障碍，建议加强认知训练。' };
  } else {
    return { level: '中重度认知障碍风险', emoji: '🔴', description: '可能存在中重度认知障碍，建议尽快就医做进一步检查。' };
  }
}

function printScoreReport(score, results) {
  const interpretation = interpretScore(score);
  console.log('\n' + '='.repeat(50));
  console.log('  📊 评估结果');
  console.log('='.repeat(50));
  console.log(`\n  总分: ${score} / 30`);
  console.log(`  评级: ${interpretation.emoji} ${interpretation.level}`);
  console.log(`  说明: ${interpretation.description}`);
  
  console.log('\n  各维度得分:');
  const domainNames = {
    visuospatial: '视空间与执行功能 (5分)',
    naming: '命名能力 (3分)',
    memory: '记忆力 (5分)',
    attention: '注意力 (6分)',
    language: '语言能力 (3分)',
    abstraction: '抽象推理 (2分)',
    delayedRecall: '延迟回忆 (5分)',
    orientation: '定向力 (6分)'
  };
  
  for (const [key, val] of Object.entries(results)) {
    const name = domainNames[key] || key;
    console.log(`    ${name}: ${val}分`);
  }
  console.log();
  
  return interpretation;
}

module.exports = {
  runMoCAAssessment,
  printScoreReport,
  interpretScore
};
