#!/usr/bin/env node
/**
 * 🧩 益智训练康复小游戏
 * 面向轻度认知症中国老年人的认知训练与评估工具
 * 
 * 流程：
 * 1. 欢迎界面
 * 2. 首次 MoCA 评估（基线）
 * 3. AI 个性化建议
 * 4. 认知训练小游戏（5个）
 * 5. 训练后 MoCA 评估
 * 6. AI 个性化建议（对比基线）
 */

const { runMoCAAssessment, printScoreReport, interpretScore } = require('./moca');
const { runTrainingGames, printGameReport } = require('./games');
const { generateRecommendation, printRecommendation } = require('./recommendation');
const { pause, closeRL } = require('./utils');

// ========== 欢迎界面 ==========
function printWelcome() {
  console.log('\n' + '🧩'.repeat(25));
  console.log('\n   🧩  益智训练康复小游戏  🧩');
  console.log('\n   专为长辈设计的认知康复训练');
  console.log('   帮助大脑保持活力，每天进步一点点！');
  console.log('\n' + '🧩'.repeat(25));
  console.log('\n  📋 今日训练流程:');
  console.log('  1️⃣  认知能力评估（约8-10分钟）');
  console.log('  2️⃣  AI 个性化建议');
  console.log('  3️⃣  益智小游戏训练（约10分钟）');
  console.log('  4️⃣  训练后复评（约5分钟）');
  console.log('  5️⃣  训练效果分析');
  console.log('\n  💡 提示：');
  console.log('  • 请放松心态，按第一感觉回答');
  console.log('  • 游戏环节不用紧张，开心玩就好');
  console.log('  • 所有数据仅保存在本地');
  console.log();
}

// ========== 主流程 ==========
async function main() {
  printWelcome();

  // --- Step 1: 首次 MoCA 评估 ---
  await pause('按回车键开始首次评估...');

  const baselineAssessment = await runMoCAAssessment('首次认知评估（基线）');
  const baselineInterpretation = printScoreReport(baselineAssessment.totalScore, baselineAssessment.results);

  // --- Step 2: AI 个性化建议（基线） ---
  await pause('按回车键获取 AI 建议...');

  // 基线阶段游戏分数为0，仅用于展示格式
  const baselineGames = {
    games: [
      { name: '记忆翻牌', score: 0, maxScore: 10 },
      { name: '数字接龙', score: 0, maxScore: 10 },
      { name: '词语接龙', score: 0, maxScore: 10 },
      { name: '找规律', score: 0, maxScore: 10 },
      { name: '颜色挑战', score: 0, maxScore: 10 }
    ],
    totalScore: 0,
    maxTotal: 50
  };

  const baselineRecommendation = await generateRecommendation(
    baselineAssessment.totalScore,
    baselineAssessment.results,
    baselineGames,
    true // first assessment
  );
  printRecommendation(baselineRecommendation);

  // --- Step 3: 认知训练小游戏 ---
  console.log('  接下来进入游戏训练环节...');
  console.log('  放松心情，开心玩游戏！');
  await pause('按回车键开始游戏...');

  const gameResults = await runTrainingGames();
  printGameReport(gameResults);

  // --- Step 4: 训练后 MoCA 评估 ---
  console.log('\n  游戏训练完成！现在来做一次训练后的复评。');
  console.log('  复评题目和首次类似，请放松回答。');
  await pause('按回车键开始复评...');

  const postAssessment = await runMoCAAssessment('训练后认知评估（复评）');
  const postInterpretation = printScoreReport(postAssessment.totalScore, postAssessment.results);

  // --- Step 5: 对比分析与AI建议 ---
  console.log('\n' + '='.repeat(50));
  console.log('  📈 训练效果对比');
  console.log('='.repeat(50));
  
  const scoreDiff = postAssessment.totalScore - baselineAssessment.totalScore;
  console.log(`\n  首次评估: ${baselineAssessment.totalScore}/30`);
  console.log(`  训练后评估: ${postAssessment.totalScore}/30`);
  console.log(`  变化: ${scoreDiff > 0 ? '+' : ''}${scoreDiff}分`);
  
  if (scoreDiff > 0) {
    console.log('  🌟 太棒了！训练后认知评估有提升！');
  } else if (scoreDiff === 0) {
    console.log('  👍 保持稳定，继续坚持训练。');
  } else {
    console.log('  💪 不要灰心，认知训练需要长期坚持。');
  }

  // 对比各维度
  console.log('\n  各维度变化:');
  const domainNames = {
    visuospatial: '视空间与执行',
    naming: '命名',
    memory: '记忆',
    attention: '注意力',
    language: '语言',
    abstraction: '抽象推理',
    delayedRecall: '延迟回忆',
    orientation: '定向力'
  };
  
  for (const [key, postScore] of Object.entries(postAssessment.results)) {
    const baseScore = baselineAssessment.results[key] || 0;
    const diff = postScore - baseScore;
    const arrow = diff > 0 ? '↑' : diff < 0 ? '↓' : '→';
    console.log(`    ${domainNames[key] || key}: ${baseScore} → ${postScore} ${arrow}`);
  }

  // --- Step 6: AI 个性化建议（训练后） ---
  await pause('\n按回车键获取训练后的 AI 建议...');

  const postRecommendation = await generateRecommendation(
    postAssessment.totalScore,
    postAssessment.results,
    gameResults,
    false // post-training assessment
  );
  printRecommendation(postRecommendation);

  // ========== 结束 ==========
  closeRL();

  console.log('\n' + '🧩'.repeat(25));
  console.log('\n  🎉  今日训练完成！');
  console.log('\n  记住：');
  console.log('  • 每天坚持训练，大脑会越来越灵活');
  console.log('  • 保持社交，多和家人朋友聊天');
  console.log('  • 规律作息，健康饮食');
  console.log('  • 定期做评估，追踪进步');
  console.log('\n  祝您健康长寿，天天开心！');
  console.log('\n' + '🧩'.repeat(25) + '\n');
}

// ========== 错误处理 ==========
process.on('SIGINT', () => {
  console.log('\n\n  👋 训练已暂停，下次继续！');
  closeRL();
  process.exit(0);
});

main().catch(err => {
  console.error('\n❌ 程序运行出错:', err.message);
  closeRL();
  process.exit(1);
});
