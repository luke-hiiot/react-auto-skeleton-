// 自动导入样式（包含默认的暗色模式支持）
import 'react-loading-skeleton/dist/skeleton.css';
import './inject-styles';

export { SkeletonProvider, useSkeletonLoading } from './skeleton-provider';
export { SkeletonTheme } from './skeleton-theme';
export * from './skeleton-html';
export { SKELETON_DEFAULT_WIDTHS } from './skeleton-config';

// Re-export react-loading-skeleton for convenience
export { default as Skeleton } from 'react-loading-skeleton';
