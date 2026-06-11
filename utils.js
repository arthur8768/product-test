/**
 * 共享工具模块
 */

const readline = require('readline');

let rlInstance = null;

function getRL() {
  if (!rlInstance) {
    rlInstance = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true
    });
  }
  return rlInstance;
}

function closeRL() {
  if (rlInstance) {
    rlInstance.close();
    rlInstance = null;
  }
}

function ask(question) {
  return new Promise(resolve => {
    const rl = getRL();
    rl.question(question, ans => resolve(ans.trim()));
  });
}

function pause(message = '按回车键继续...') {
  return ask('\n  ' + message);
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

module.exports = { getRL, closeRL, ask, pause, delay };
