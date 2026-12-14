export interface SectionMeta {
  title: string;
  num: string;
  subtitle: string;
  accent: string;
  accentMuted: string;
  tagClass: string;
}

/** 专栏的站名和分组写在这里，文章放在 src/content/notes。 */
export const site = {
  name: '设计模式',
  description:
    '一份中文设计模式笔记：从模式动机和 UML 图出发，读懂创建型、结构型与行为型模式的代码与取舍。',
  author: 'Devzvn',
  authorRole: '把反复出现的设计问题写成能回看的模式笔记',
  authorUrl: 'https://github.com/Devzvn',
  githubUrl: 'https://github.com/Devzvn/design-patterns',
  /** 形如 owner/name。填写后，首页显示 Star，笔记页出现「在 GitHub 编辑」。 */
  githubRepo: 'Devzvn/design-patterns',
  githubLabel: '仓库',
  eyebrow: '博客专栏',
  lead: '从模式动机读到代码实现，把 GoF 的模式变成能直接用的判断力。',
  summary:
    '23 种 GoF 模式，加上简单工厂、设计原则与 UML。\n每篇都回答同一个问题：这个模式在防什么，代价是什么。',
  status: '持续整理 · 按创建型、结构型、行为型展开',
  formats: 'UML 类图、模式动机、可运行代码与辨析',
  routeTitle: '建议的阅读顺序',
  routeHint: '先读导引建立地图，再按创建型、结构型、行为型逐组阅读。',
  routeFootLabel: '',
  routeFootLink: '',
  directoryTitle: '专栏目录',
  directoryHint: '按导引、创建型、结构型、行为型、索引与辨析分组，顺序即建议的阅读顺序。',
  year: 2026,
  styleSourceName: 'Deep Agents 实战',
  styleSourceUrl: 'https://github.com/datawhalechina/deepagents-in-action',
};

export const sections: SectionMeta[] = [
  {
    title: '导引',
    num: 'I',
    subtitle: '先建立地图：模式是什么、背后的原则、读懂结构图的 UML 基础',
    accent: '#1a1a2e',
    accentMuted: 'rgba(26,26,46,0.06)',
    tagClass: 'bg-ink text-white',
  },
  {
    title: '创建型模式',
    num: 'II',
    subtitle: '把“new 谁”的决定从客户端挪走',
    accent: '#b8860b',
    accentMuted: 'rgba(184,134,11,0.06)',
    tagClass: 'bg-gold text-white',
  },
  {
    title: '结构型模式',
    num: 'III',
    subtitle: '类与对象如何组装成更大的结构',
    accent: '#2b6cb0',
    accentMuted: 'rgba(43,108,176,0.06)',
    tagClass: 'bg-accent text-white',
  },
  {
    title: '行为型模式',
    num: 'IV',
    subtitle: '对象之间怎样分责、通信与改变行为',
    accent: '#2f6f4e',
    accentMuted: 'rgba(47,111,78,0.06)',
    tagClass: 'bg-ink text-white',
  },
  {
    title: '索引与辨析',
    num: 'V',
    subtitle: '按症状查模式、看框架里的落点、避开过度设计',
    accent: '#6b4f8a',
    accentMuted: 'rgba(107,79,138,0.06)',
    tagClass: 'bg-ink text-white',
  },
];

export function sectionMeta(title: string): SectionMeta {
  return (
    sections.find((section) => section.title === title) ?? {
      title,
      num: '·',
      subtitle: '',
      accent: '#1a1a2e',
      accentMuted: 'rgba(26,26,46,0.06)',
      tagClass: 'bg-ink text-white',
    }
  );
}
