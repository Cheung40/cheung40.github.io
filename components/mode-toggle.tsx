"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ModeToggle() {
  // 获取当前主题和设置主题函数
  const { theme, setTheme } = useTheme()
  
  // 确保在主题加载完成前不执行切换
  const [mounted, setMounted] = React.useState(false)
  
  React.useEffect(() => {
    setMounted(true)
  }, [])

  // 仅在组件挂载后渲染，避免水合不匹配
  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="size-12 rounded-full">
        <Sun className="size-5" />
      </Button>
    )
  }

  return (
    <Button 
      variant="ghost" 
      size="icon" 
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="size-12 rounded-full"
    >
      <Sun className="size-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
    </Button>
  )
}