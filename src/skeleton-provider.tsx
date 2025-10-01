import { createContext, useContext, ReactNode, cloneElement, isValidElement, Children, useMemo } from 'react';
import { Span, P, H1, H2, H3, H4, H5, H6, Label, A, Strong, Em, B, I, Small, Mark, Code, Pre, Blockquote, Cite, Time, Button, Textarea, Select, Input, Td, Th, Dt, Dd, Img } from './skeleton-html';
import { SKELETON_DEFAULT_WIDTHS } from './skeleton-config';

interface SkeletonContextType {
    loading: boolean;
}

export const SkeletonContext = createContext<SkeletonContextType>({ loading: false });

export function useSkeletonLoading() {
    return useContext(SkeletonContext);
}

interface SkeletonProviderProps {
    loading: boolean;
    children: ReactNode;
}

// 只替换内容标签，跳过布局标签（div, section, article 等）
const tagToSkeletonComponent: Record<string, any> = {
    // 文本标签
    span: Span,
    p: P,
    h1: H1,
    h2: H2,
    h3: H3,
    h4: H4,
    h5: H5,
    h6: H6,
    label: Label,
    a: A,
    strong: Strong,
    em: Em,
    b: B,
    i: I,
    small: Small,
    mark: Mark,
    code: Code,
    pre: Pre,
    blockquote: Blockquote,
    cite: Cite,
    time: Time,
    button: Button,
    // 表单元素
    input: Input,
    textarea: Textarea,
    select: Select,
    // 表格元素
    td: Td,
    th: Th,
    // 定义列表
    dt: Dt,
    dd: Dd,
    // 图片
    img: Img,
};

/**
 * 递归转换子元素，将原生 HTML 标签替换为骨架组件
 * @param children - React 子元素
 * @param loading - 是否处于加载状态
 * @returns 转换后的子元素
 */
function transformChildren(children: ReactNode, loading: boolean): ReactNode {
    return Children.map(children, (child) => {
        if (!isValidElement(child)) {
            return child;
        }

        const element = child as any;
        const type = element.type;

        // 跳过嵌套的 SkeletonProvider，避免重复转换
        if (type === SkeletonProvider) {
            return child;
        }

        // 如果是 React 组件（函数或类），不处理其内部，只递归子元素
        if (typeof type === 'function' || (type && typeof type === 'object')) {
            if (element.props?.children) {
                const transformedChildren = transformChildren(element.props.children, loading);
                return cloneElement(element, { key: element.key }, transformedChildren);
            }
            return child;
        }

        // 如果是需要替换的内容标签
        if (typeof type === 'string' && tagToSkeletonComponent[type]) {
            const SkeletonComponent = tagToSkeletonComponent[type];
            const props = element.props;

            // loading=true 时，清空 children，只显示骨架
            const transformedChildren = loading ? null : transformChildren(props.children, loading);

            // 使用统一的配置文件获取默认宽度
            const skeletonWidth = props['data-skeleton-width'] ?? SKELETON_DEFAULT_WIDTHS[type] ?? 100;

            return (
                <SkeletonComponent
                    {...props}
                    key={element.key}
                    loading={loading}
                    skeletonWidth={skeletonWidth}
                    skeletonHeight={props['data-skeleton-height']}
                    skeletonCount={props['data-skeleton-count']}
                    skeletonCircle={props['data-skeleton-circle']}
                >
                    {transformedChildren}
                </SkeletonComponent>
            );
        }

        // 对于布局标签（div, section 等），只递归处理子元素
        if (element.props?.children) {
            const transformedChildren = transformChildren(element.props.children, loading);
            return cloneElement(element, { key: element.key }, transformedChildren);
        }

        return child;
    });
}

/**
 * 骨架屏 Provider 组件
 * 自动将原生 HTML 标签（span, p, h1-h6 等）转换为带骨架屏功能的组件
 *
 * @example
 * ```tsx
 * <SkeletonProvider loading={isLoading}>
 *   <div>
 *     <h3>标题</h3>
 *     <p data-skeleton-count={3}>内容</p>
 *     <span>作者</span>
 *   </div>
 * </SkeletonProvider>
 * ```
 */
export function SkeletonProvider({ loading, children }: SkeletonProviderProps) {
    const transformedChildren = useMemo(
        () => transformChildren(children, loading),
        [children, loading]
    );

    return (
        <SkeletonContext.Provider value={{ loading }}>
            {transformedChildren}
        </SkeletonContext.Provider>
    );
}
