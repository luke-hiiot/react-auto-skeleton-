/**
 * 骨架屏默认宽度配置
 * 根据不同 HTML 标签类型提供智能默认宽度
 *
 * 使用场景：
 * - SkeletonProvider 自动转换时使用
 * - 手动使用骨架组件时作为后备值
 *
 * 优先级：
 * 1. 组件 prop (skeletonWidth)
 * 2. data-skeleton-width 属性
 * 3. 此配置文件的默认值
 * 4. 后备值 100
 */
export const SKELETON_DEFAULT_WIDTHS: Record<string, number | string> = {
  // 标题 - 逐级递减
  h1: 300,
  h2: 250,
  h3: 200,
  h4: 180,
  h5: 160,
  h6: 140,

  // 文本 - p 标签占满容器宽度，行内元素用固定宽度
  p: '100%',
  span: 60,
  label: 80,
  a: 120,
  strong: 80,
  em: 80,
  b: 80,
  i: 80,
  small: 60,
  code: 100,
  time: 100,
  mark: 80,

  // 表单 - 常见表单元素宽度
  button: 80,
  input: 120,
  textarea: '100%',
  select: 150,

  // 表格 - 单元格默认宽度
  td: 100,
  th: 100,

  // 列表 - 定义列表和普通列表
  dt: 100,
  dd: 150,
  li: '100%',

  // 图片 - 默认中等尺寸
  img: 64,
};
