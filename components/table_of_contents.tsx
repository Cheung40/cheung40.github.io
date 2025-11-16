"use client";
import { useEffect, useState, useRef } from "react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    // 获取所有标题元素（h1, h2, h3）
    const headingElements = document.querySelectorAll('h1, h2, h3');
    const headingsArray = Array.from(headingElements).map((el, index) => {
      const text = el.textContent || '';
      const baseId = text.replace(/\s+/g, '-').toLowerCase();
      // 添加索引确保唯一性
      const uniqueId = `${baseId}-${index}`;
      
      return {
        id: uniqueId,
        text: text,
        level: parseInt(el.tagName.replace('H', '')),
      };
    });

    // 更新标题 ID，确保锚点跳转
    headingElements.forEach((el, index) => {
      el.id = headingsArray[index].id;
    });

    setHeadings(headingsArray);

    // 监听滚动事件，更新当前活跃的标题
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // 添加偏移量

      for (let i = headingsArray.length - 1; i >= 0; i--) {
        const element = document.getElementById(headingsArray[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(headingsArray[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 当活跃项改变时，自动滚动到该项
  useEffect(() => {
    if (activeId && activeItemRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const activeItem = activeItemRef.current;
      
      const containerRect = container.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      
      // 如果活跃项不在可视区域内，滚动到该项
      if (itemRect.top < containerRect.top || itemRect.bottom > containerRect.bottom) {
        activeItem.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
    }
  }, [activeId]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="sticky top-20 w-full">
      <div 
        ref={scrollContainerRef}
        className="max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800"
      >
        <ul className="space-y-1 pr-3">
          {headings.map((heading) => (
            <li 
              key={heading.id}
              ref={activeId === heading.id ? activeItemRef : null}
            >
              <button
                onClick={() => scrollToHeading(heading.id)}
                className={`text-left w-full px-3 rounded text-sm transition-colors truncate cursor-pointer ${
                  activeId === heading.id
                    ? 'text-black dark:text-white'
                    : 'text-gray-400 hover:text-black dark:text-gray-400 dark:hover:text-white'
                }`}
                style={{
                  paddingLeft: `${(heading.level - 1) * 16 + 12}px`,
                }}
                title={heading.text}
              >
                {heading.text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default TableOfContents;