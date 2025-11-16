"use client";
import { ShootingStars } from "@/components/shooting-stars";
import { StarsBackground } from "@/components/stars-background";
import { TypingAnimation } from "@/components/typing-animation";
import { useTheme } from "next-themes";

export default function Page() {
  // 获取当前主题
  const { theme } = useTheme();

  return (
    <div className="page-container">
      {/* <ShootingStars />
      <StarsBackground /> */}
      <div className="text-center space-y-8">
        <TypingAnimation
          className="text-6xl font-normal text-gray-900 dark:text-white font-mono"
          duration={150}
          showCursor={true}
          cursorBlinkSpeed={600}
          loop={true}
          loopDelay={3000}
          deleteSpeed={80}
        >
          {/* {theme === 'dark' ? (
            [
              "不要温和地走进那个良夜",
              "白昼将尽，暮年仍应燃烧咆哮",
              "怒斥吧，怒斥光明的消逝",
            ]
          ) : (
            [
              "不要温和地走进那个良夜",
              "白昼将尽，暮年仍应燃烧咆哮",
              "怒斥吧，怒斥光明的消逝",
            ]
          )} */}
          {[
            "不要温和地走进那个良夜",
            "白昼将尽，暮年仍应燃烧咆哮",
            "怒斥吧，怒斥光明的消逝",
          ]}
        </TypingAnimation>
        <TypingAnimation
          className="text-2xl text-gray-600 dark:text-gray-300 font-mono"
          duration={100}
          delay={2000}
          showCursor={true}
          cursorBlinkSpeed={800}
          loop={true}
          loopDelay={2000}
          deleteSpeed={50}
        >
          {/* {theme === 'dark' ? (
            [
              "Don't walk gently into that good night.",
              "Old age should burn and rave at close of day.",
              "Rage, rage against the dying of the light.",
            ]
          ) : (
            [
              "Don't walk gently into that good night.",
              "Old age should burn and rave at close of day.",
              "Rage, rage against the dying of the light.",
            ]
          )} */}
          {[
            "Don't walk gently into that good night.",
            "Old age should burn and rave at close of day.",
            "Rage, rage against the dying of the light.",
          ]}
        </TypingAnimation>
      </div>
    </div>
  );
}