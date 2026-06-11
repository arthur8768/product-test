/**
 * AI 推荐模块
 * 基于 MoCA 评估和游戏训练结果，调用百炼 CLI 生成个性化康复建议
 */

const { execSync } = require('child_process');

function getBlPath() {
  return process.env.BL_BIN || `${require('os').homedir()}/.npm-global/bin/bl`;
}

/**
 * 调用 bl CLI 生成个性化建议
 */
async function generateRecommendation(mocaScore, mocaResults, gameResults, isFirstAssessment) {
  const blPath = getBlPath();

  // 构建各维度弱项
  const weakDomains = [];
  const domainNames = {
    visuospatial: '视空间与执行功能',
    naming: '命名能力',
    memory: '记忆力',
    attention: '注意力',
    language: '语言能力',
    abstraction: '抽象推理',
    delayedRecall: '延迟回忆',
    orientation: '定向力'
  };

  const domainMaxScores = {
    visuospatial: 5, naming: 3, memory: 5, attention: 6,
    language: 3, abstraction: 2, delayedRecall: 5, orientation: 6
  };

  for (const [key, score] of Object.entries(mocaResults)) {
    const maxScore = domainMaxScores[key] || 5;
    const pct = score / maxScore;
    if (pct < 0.6) {
      weakDomains.push(`${domainNames[key]}（${score}/${maxScore}）`);
    }
  }

  const weakDomainText = weakDomains.length > 0 
    ? weakDomains.join('、')
    : '各维度表现均衡';

  const gameWeaknesses = gameResults.games
    .filter(g => g.score < 6)
    .map(g => `${g.name}（${g.score}/${g.maxScore}）`);

  const gameWeakText = gameWeaknesses.length > 0
    ? gameWeaknesses.join('、')
    : '游戏表现良好';

  const assessmentType = isFirstAssessment ? '首次基线评估' : '训练后复评';

  const prompt = `你是一位专业的老年认知康复专家，请根据以下评估结果为这位中国老年人制定个性化的认知训练建议和日常生活建议。

【评估类型】${assessmentType}

【MoCA简化版评估结果】
- 总分：${mocaScore}/30分
- 薄弱认知维度：${weakDomainText}

【认知训练游戏结果】
- 游戏薄弱项：${gameWeakText}
- 各游戏得分：${gameResults.games.map(g => `${g.name}:${g.score}/${g.maxScore}`).join('，')}

【要求】
请用温暖、鼓励的语气，用中文回答，内容包含：

1. 📊 **评估解读**：简要总结当前认知状态（2-3句话）
2. 🎯 **重点训练方向**：根据薄弱维度，推荐3-4个具体的认知训练方向
3. 🏠 **日常生活建议**：5条切实可行的日常生活方式建议（饮食、运动、社交、作息等）
4. 🎮 **游戏训练建议**：根据游戏得分，推荐重点练习哪些小游戏
5. ⚠️ **就医提醒**：如果分数偏低，温和地提醒是否需要就医
6. 💪 **鼓励的话**：一句温暖的鼓励

请注意：
- 语气要像跟家里老人说话一样亲切
- 建议要具体可操作，不要太学术化
- 如果是首次评估，侧重了解基线；如果是复评，侧重对比和进步`;

  try {
    console.log('\n  🤖 正在调用百炼AI生成个性化建议...\n');
    const result = execSync(
      `${blPath} text chat --message ${JSON.stringify(prompt)} --non-interactive --output json`,
      { encoding: 'utf-8', timeout: 120000 }
    );
    const parsed = JSON.parse(result);
    return parsed.choices?.[0]?.message?.content || result;
  } catch (error) {
    return '⚠️ 无法连接AI服务，请检查 bl CLI 是否正确安装和认证。\n' + error.message;
  }
}

function printRecommendation(recommendation) {
  console.log('\n' + '='.repeat(50));
  console.log('  🤖 AI 个性化建议');
  console.log('='.repeat(50) + '\n');
  console.log(recommendation);
  console.log();
}

module.exports = {
  generateRecommendation,
  printRecommendation
};
