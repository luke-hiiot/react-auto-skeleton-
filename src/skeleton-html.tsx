import Skeleton from 'react-loading-skeleton';
import { forwardRef, createElement, ComponentPropsWithRef, ElementType, useContext } from 'react';
import { SkeletonContext } from './skeleton-provider';
import { SKELETON_DEFAULT_WIDTHS } from './skeleton-config';

interface SkeletonProps {
  loading?: boolean;
  skeletonWidth?: number | string;
  skeletonHeight?: number | string;
  skeletonCount?: number;
  skeletonCircle?: boolean;
  // 统一的别名，支持 kebab-case 风格
  'data-skeleton-width'?: number | string;
  'data-skeleton-height'?: number | string;
  'data-skeleton-count'?: number;
  'data-skeleton-circle'?: boolean;
}

/**
 * 创建通用的骨架组件工厂
 * @param tag - HTML 标签名称
 * @returns 骨架组件
 */
function createSkeletonComponent<T extends ElementType>(tag: T) {
  const isVoidElement = typeof tag === 'string' && ['img', 'input', 'br', 'hr', 'meta', 'link'].includes(tag);
  const isSpecialElement = typeof tag === 'string' && ['select', 'textarea'].includes(tag);

  return forwardRef<
    any,
    ComponentPropsWithRef<T> & SkeletonProps
  >(({ loading: loadingProp, skeletonWidth, skeletonHeight, skeletonCount, skeletonCircle, children, className, style, ...props }, ref) => {
    const context = useContext(SkeletonContext);

    // 支持三种方式触发骨架屏：
    // 1. 显式传递 loading prop
    // 2. 从 context 读取（SkeletonProvider 提供）
    // 3. 通过 data-skeleton 属性（自动转换模式）
    const loading = loadingProp ?? (props as any)['data-skeleton'] ?? context?.loading ?? false;

    // 读取 data-skeleton-* 属性
    const dataWidth = (props as any)['data-skeleton-width'];
    const dataHeight = (props as any)['data-skeleton-height'];
    const dataCount = (props as any)['data-skeleton-count'];
    const dataCircle = (props as any)['data-skeleton-circle'];

    if (loading) {
      // 优先级：prop > data-attribute > config > fallback
      const finalWidth = skeletonWidth ?? dataWidth ?? (typeof tag === 'string' ? SKELETON_DEFAULT_WIDTHS[tag] : undefined) ?? 100;
      const finalHeight = skeletonHeight ?? dataHeight;
      const finalCount = skeletonCount ?? dataCount;
      const finalCircle = skeletonCircle ?? dataCircle;

      // 移除 data-skeleton-* 属性，避免传递到 DOM
      const cleanProps = { ...props };
      delete (cleanProps as any)['data-skeleton'];
      delete (cleanProps as any)['data-skeleton-width'];
      delete (cleanProps as any)['data-skeleton-height'];
      delete (cleanProps as any)['data-skeleton-count'];
      delete (cleanProps as any)['data-skeleton-circle'];

      // 对于 void 元素（img, input 等），直接返回 Skeleton，不包裹
      if (isVoidElement) {
        return (
          <Skeleton
            width={finalWidth}
            height={finalHeight}
            count={finalCount}
            circle={finalCircle}
          />
        );
      }

      // 对于特殊元素（select, textarea），直接返回 Skeleton，不包裹
      if (isSpecialElement) {
        return (
          <Skeleton
            width={finalWidth}
            height={finalHeight}
            count={finalCount}
            circle={finalCircle}
          />
        );
      }

      // 用原标签包裹 skeleton，保留 className 和 style 以继承高度/行高
      return createElement(
        tag,
        { ref, className, style, ...cleanProps },
        <Skeleton
          width={finalWidth}
          height={finalHeight}
          count={finalCount}
          circle={finalCircle}
        />
      );
    }

    return createElement(tag, { ref, className, style, ...props }, children);
  });
}

// 导出所有常用组件
export const Div = createSkeletonComponent('div');
export const Span = createSkeletonComponent('span');
export const P = createSkeletonComponent('p');
export const H1 = createSkeletonComponent('h1');
export const H2 = createSkeletonComponent('h2');
export const H3 = createSkeletonComponent('h3');
export const H4 = createSkeletonComponent('h4');
export const H5 = createSkeletonComponent('h5');
export const H6 = createSkeletonComponent('h6');
export const Label = createSkeletonComponent('label');
export const A = createSkeletonComponent('a');
export const Strong = createSkeletonComponent('strong');
export const Em = createSkeletonComponent('em');
export const B = createSkeletonComponent('b');
export const I = createSkeletonComponent('i');
export const Small = createSkeletonComponent('small');
export const Mark = createSkeletonComponent('mark');
export const Code = createSkeletonComponent('code');
export const Pre = createSkeletonComponent('pre');
export const Blockquote = createSkeletonComponent('blockquote');
export const Cite = createSkeletonComponent('cite');
export const Time = createSkeletonComponent('time');
export const Button = createSkeletonComponent('button');
export const Textarea = createSkeletonComponent('textarea');
export const Select = createSkeletonComponent('select');
export const Input = createSkeletonComponent('input');
export const Td = createSkeletonComponent('td');
export const Th = createSkeletonComponent('th');
export const Dt = createSkeletonComponent('dt');
export const Dd = createSkeletonComponent('dd');
export const Li = createSkeletonComponent('li');
export const Ul = createSkeletonComponent('ul');
export const Ol = createSkeletonComponent('ol');
export const Section = createSkeletonComponent('section');
export const Article = createSkeletonComponent('article');
export const Header = createSkeletonComponent('header');
export const Footer = createSkeletonComponent('footer');
export const Nav = createSkeletonComponent('nav');
export const Aside = createSkeletonComponent('aside');
export const Main = createSkeletonComponent('main');
export const Img = createSkeletonComponent('img');

// 设置 displayName
Div.displayName = 'Div';
Span.displayName = 'Span';
P.displayName = 'P';
H1.displayName = 'H1';
H2.displayName = 'H2';
H3.displayName = 'H3';
H4.displayName = 'H4';
H5.displayName = 'H5';
H6.displayName = 'H6';
Label.displayName = 'Label';
A.displayName = 'A';
Strong.displayName = 'Strong';
Em.displayName = 'Em';
B.displayName = 'B';
I.displayName = 'I';
Small.displayName = 'Small';
Mark.displayName = 'Mark';
Code.displayName = 'Code';
Pre.displayName = 'Pre';
Blockquote.displayName = 'Blockquote';
Cite.displayName = 'Cite';
Time.displayName = 'Time';
Button.displayName = 'Button';
Textarea.displayName = 'Textarea';
Select.displayName = 'Select';
Input.displayName = 'Input';
Td.displayName = 'Td';
Th.displayName = 'Th';
Dt.displayName = 'Dt';
Dd.displayName = 'Dd';
Li.displayName = 'Li';
Ul.displayName = 'Ul';
Ol.displayName = 'Ol';
Section.displayName = 'Section';
Article.displayName = 'Article';
Header.displayName = 'Header';
Footer.displayName = 'Footer';
Nav.displayName = 'Nav';
Aside.displayName = 'Aside';
Main.displayName = 'Main';
Img.displayName = 'Img';
