import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '程序员英语语法',
  description: '专为程序员设计的英语语法学习笔记',
  lang: 'zh-CN',
  lastUpdated: true,
  ignoreDeadLinks: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
  ],

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '开始学习', link: '/00-学习指南' },
      {
        text: '快速查阅',
        items: [
          { text: '高频词汇表', link: '/Appendix/A1-程序员高频词汇表' },
          { text: '缩写术语', link: '/Appendix/A2-常见缩写与术语' },
          { text: '学习资源', link: '/Appendix/A3-学习资源推荐' },
        ],
      },
    ],

    sidebar: [
      {
        text: '📖 学习指南',
        items: [
          { text: '开始之前', link: '/00-学习指南' },
        ],
      },
      {
        text: 'Part 1: 词性基础',
        collapsed: false,
        items: [
          { text: '01 名词', link: '/Part1-词性基础/01-名词' },
          { text: '02 代词', link: '/Part1-词性基础/02-代词' },
          { text: '03 冠词', link: '/Part1-词性基础/03-冠词' },
          { text: '04 动词基础', link: '/Part1-词性基础/04-动词基础' },
          { text: '05 形容词与副词', link: '/Part1-词性基础/05-形容词与副词' },
          { text: '06 介词', link: '/Part1-词性基础/06-介词' },
          { text: '07 连词', link: '/Part1-词性基础/07-连词' },
        ],
      },
      {
        text: 'Part 2: 时态与语态',
        collapsed: false,
        items: [
          { text: '08 一般现在时', link: '/Part2-时态与语态/08-一般现在时' },
          { text: '09 过去时与完成时', link: '/Part2-时态与语态/09-一般过去时与现在完成时' },
          { text: '10 将来时与进行时', link: '/Part2-时态与语态/10-将来时与进行时' },
          { text: '11 被动语态', link: '/Part2-时态与语态/11-被动语态' },
          { text: '12 情态动词', link: '/Part2-时态与语态/12-情态动词' },
        ],
      },
      {
        text: 'Part 3: 句子结构',
        collapsed: false,
        items: [
          { text: '13 五大基本句型', link: '/Part3-句子结构/13-五大基本句型' },
          { text: '14 祈使句', link: '/Part3-句子结构/14-祈使句' },
          { text: '15 疑问句与否定句', link: '/Part3-句子结构/15-疑问句与否定句' },
          { text: '16 There be 与 It 句型', link: '/Part3-句子结构/16-There-be与It句型' },
        ],
      },
      {
        text: 'Part 4: 从句与长句',
        collapsed: false,
        items: [
          { text: '17 定语从句', link: '/Part4-从句与长句/17-定语从句' },
          { text: '18 状语从句', link: '/Part4-从句与长句/18-状语从句' },
          { text: '19 名词性从句', link: '/Part4-从句与长句/19-名词性从句' },
          { text: '20 非谓语动词', link: '/Part4-从句与长句/20-非谓语动词' },
          { text: '21 长句拆解实战', link: '/Part4-从句与长句/21-长句拆解实战' },
        ],
      },
      {
        text: 'Part 5: 技术写作实战',
        collapsed: false,
        items: [
          { text: '22 Commit Message', link: '/Part5-技术写作实战/22-Commit-Message写作' },
          { text: '23 代码注释', link: '/Part5-技术写作实战/23-代码注释与文档注释' },
          { text: '24 README 与 API 文档', link: '/Part5-技术写作实战/24-README与API文档' },
          { text: '25 Issue 与 PR', link: '/Part5-技术写作实战/25-Issue与PR描述' },
          { text: '26 技术博客', link: '/Part5-技术写作实战/26-技术博客写作' },
          { text: '27 错误信息阅读', link: '/Part5-技术写作实战/27-错误信息与日志阅读' },
          { text: '28 与 AI/Agent 英文对话', link: '/Part5-技术写作实战/28-与AI和Agent英文对话' },
        ],
      },
      {
        text: '📎 附录',
        collapsed: false,
        items: [
          { text: 'A1 高频词汇表', link: '/Appendix/A1-程序员高频词汇表' },
          { text: 'A2 缩写与术语', link: '/Appendix/A2-常见缩写与术语' },
          { text: 'A3 学习资源', link: '/Appendix/A3-学习资源推荐' },
        ],
      },
    ],

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    docFooter: {
      prev: '上一章',
      next: '下一章',
    },

    lastUpdated: {
      text: '最后更新',
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '深色模式',
  },
})
