'use client';

import { SkeletonTheme as BaseSkeletonTheme } from 'react-loading-skeleton';
import { useEffect, useState, ReactNode } from 'react';

interface SkeletonThemeProps {
  children: ReactNode;
  baseColor?: string;
  highlightColor?: string;
  borderRadius?: string | number;
  duration?: number;
}

export function SkeletonTheme({
  children,
  baseColor: customBaseColor,
  highlightColor: customHighlightColor,
  borderRadius,
  duration,
}: SkeletonThemeProps) {
  const [colors, setColors] = useState({
    base: customBaseColor || '#f0f0f0',
    highlight: customHighlightColor || '#f8f8f8'
  });

  useEffect(() => {
    // 如果提供了自定义颜色，直接使用
    if (customBaseColor && customHighlightColor) {
      setColors({
        base: customBaseColor,
        highlight: customHighlightColor,
      });
      return;
    }

    // 否则从 CSS 变量读取（支持暗色模式）
    const updateColors = () => {
      const root = document.documentElement;
      const baseColor = getComputedStyle(root).getPropertyValue('--skeleton-base').trim();
      const highlightColor = getComputedStyle(root).getPropertyValue('--skeleton-highlight').trim();
      setColors({
        base: baseColor || customBaseColor || '#f0f0f0',
        highlight: highlightColor || customHighlightColor || '#f8f8f8',
      });
    };

    updateColors();

    // 监听主题变化
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class' || mutation.attributeName === 'data-theme') {
          updateColors();
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    return () => observer.disconnect();
  }, [customBaseColor, customHighlightColor]);

  return (
    <BaseSkeletonTheme
      baseColor={colors.base}
      highlightColor={colors.highlight}
      borderRadius={borderRadius}
      duration={duration}
    >
      {children}
    </BaseSkeletonTheme>
  );
}
