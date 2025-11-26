import { useEffect, useRef, useState } from 'react';

/**
 * 自定义Hook：滚动触发动画
 * 当元素进入视口时触发动画效果
 *
 * @param {Object} options - IntersectionObserver配置选项
 * @param {number} options.threshold - 触发阈值 (0-1)
 * @param {string} options.rootMargin - 根边距
 * @param {boolean} options.triggerOnce - 是否只触发一次
 * @returns {[ref, isVisible]} - [元素引用, 是否可见]
 */
export const useScrollAnimation = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    triggerOnce = true,
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // 如果设置了只触发一次，则在触发后断开观察
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, isVisible];
};

/**
 * 自定义Hook：批量滚动动画
 * 用于需要逐个触发动画的列表项
 *
 * @param {number} itemCount - 项目数量
 * @param {Object} options - IntersectionObserver配置选项
 * @returns {Function} - 返回一个函数，用于获取特定项的ref和状态
 */
export const useStaggeredAnimation = (itemCount, options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    staggerDelay = 100, // 每个项目的延迟时间（毫秒）
  } = options;

  const refs = useRef([]);
  const [visibleItems, setVisibleItems] = useState(new Set());

  useEffect(() => {
    const observers = refs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            // 添加延迟以实现交错效果
            setTimeout(() => {
              setVisibleItems((prev) => new Set([...prev, index]));
            }, index * staggerDelay);
            observer.unobserve(ref);
          }
        },
        {
          threshold,
          rootMargin,
        }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, [itemCount, threshold, rootMargin, staggerDelay]);

  return (index) => ({
    ref: (el) => (refs.current[index] = el),
    isVisible: visibleItems.has(index),
  });
};

export default useScrollAnimation;
