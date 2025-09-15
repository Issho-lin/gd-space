/*
 * @Author: linqibin
 * @Date: 2023-05-04 17:15:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-19 16:02:07
 * @Description: 
 * 
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */

/** @type {import('cz-git').UserConfig} */
module.exports = {
  rules: {
    "header-max-length": [0, "always", 72],
  },
  prompt: {
    types: [
      { value: '✨feat', name: 'feat:   添加新的功能开发' },
      { value: '🐛fix', name: 'fix:    修复一个Bug' },
      { value: '📝docs', name: 'docs:   变更的只有文档' },
      { value: '💄style', name: 'style:    仅添加或更新UI和样式文件' },
      { value: '💡comments ', name: 'comments:    添加或更新注释' },
      { value: '♻️refactor', name: 'refactor:   代码重构' },
      { value: '⚡️perf', name: 'perf:   提升性能' },
      { value: '✅test', name: 'test:   添加一个测试' },
      { value: '🔧config', name: 'config:   添加或更新配置文件' },
      { value: '⏪revert', name: 'revert:    代码回退' },
      { value: '🎉begin', name: 'begin:    开始新项目' },
      { value: '🔨ci', name: 'ci:   添加或更新开发脚本' },
      { value: '🔥remove', name: 'remove:   仅删除代码或文件' },
      { value: '🔖release', name: 'release:    版本/标签' },
      { value: '➕install', name: 'install:    安装依赖' },
      { value: '➖uninstall', name: 'uninstall:    删除依赖' },
      { value: '⬆️upgrade', name: 'upgrade:   升级依赖' },
      { value: '⬇️downgrade', name: 'downgrade:   降级依赖' },
      { value: '🏷️type', name: 'type:   仅添加或更新ts类型' },
    ],
    messages: {
      type: '选择一种你的提交类型:',
      // scope: '选择一个scope (可选):',
      customScope: 'Denote the SCOPE of this change:',
      subject: '短说明:\n',
      body: '长说明，使用"|"换行(可选)：\n',
      breaking: '非兼容性说明 (可选):\n',
      footer: '关联关闭的issue，例如：#31, #34(可选):\n',
      confirmCommit: '确定提交说明?(yes/no)',
    },
    allowCustomScopes: false,
    allowBreakingChanges: ['feat', 'fix'],
    maxSubjectLength: 100,
  }
}

