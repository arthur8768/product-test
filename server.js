const express = require('express');
const path = require('path');
const { execSync } = require('child_process');
const os = require('os');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Get bl path
function getBlPath() {
  return process.env.BL_BIN || `${os.homedir()}/.npm-global/bin/bl`;
}

// API: Generate AI recommendation
app.post('/api/recommend', async (req, res) => {
  const { mocaScore, mocaResults, gameResults, isFirst } = req.body;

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

  const weakDomains = [];
  for (const [key, score] of Object.entries(mocaResults || {})) {
    const maxScore = domainMaxScores[key] || 5;
    if (score / maxScore < 0.6) {
      weakDomains.push(`${domainNames[key] || key}（${score}/${maxScore}）`);
    }
  }

  const weakDomainText = weakDomains.length > 0 ? weakDomains.join('、') : '各维度表现均衡';
  const assessmentType = isFirst ? '首次基线评估' : '训练后复评';

  const prompt = `你是一位专业的老年认知康复专家，请根据以下评估结果为这位中国老年人制定个性化的认知训练建议和日常生活建议。

【评估类型】${assessmentType}

【MoCA简化版评估结果】
- 总分：${mocaScore}/30分
- 薄弱认知维度：${weakDomainText}

【认知训练游戏结果】
${(gameResults.games || []).map(g => `- ${g.name}: ${g.score}/${g.maxScore}`).join('\n')}
- 总分：${gameResults.totalScore}/${gameResults.maxTotal}

【要求】
请用温暖、鼓励的语气，用中文回答，内容包含：

1. 📊 评估解读：简要总结当前认知状态（2-3句话）
2. 🎯 重点训练方向：根据薄弱维度，推荐3-4个具体的认知训练方向
3. 🏠 日常生活建议：5条切实可行的日常生活方式建议（饮食、运动、社交、作息等）
4. 🎮 游戏训练建议：根据游戏得分，推荐重点练习哪些小游戏
5. ⚠️ 就医提醒：如果分数偏低，温和地提醒是否需要就医
6. 💪 鼓励的话：一句温暖的鼓励

请注意：
- 语气要像跟家里老人说话一样亲切
- 建议要具体可操作，不要太学术化`;

  try {
    const blPath = getBlPath();
    const result = execSync(
      `${blPath} text chat --message ${JSON.stringify(prompt)} --non-interactive --output json`,
      { encoding: 'utf-8', timeout: 120000 }
    );
    const parsed = JSON.parse(result);
    const content = parsed.choices?.[0]?.message?.content || '无法解析AI回复';
    res.json({ success: true, content });
  } catch (error) {
    res.json({ success: false, error: '无法连接AI服务，请检查 bl CLI 是否正确安装和认证。' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🧩 益智训练康复小游戏 Web 版`);
  console.log(`   服务已启动: http://localhost:${PORT}`);
  console.log(`   请在浏览器中打开上述地址\n`);
});
