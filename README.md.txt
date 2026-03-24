# 蓝色圆形移动动画

使用 Remotion 制作的 5 秒动画：蓝色圆形从左向右移动，背景渐变。

## 🎬 效果预览

视频文件在 `out/video.mp4`，可直接播放查看效果。

## 🚀 快速开始

### 安装依赖
\`\`\`bash
npm install
\`\`\`

### 预览动画
\`\`\`bash
npx remotion studio
\`\`\`

### 渲染视频
\`\`\`bash
npx remotion render CircleAnimation out/video.mp4 --codec h264
\`\`\`

## 📁 项目结构

\`\`\`
remotion-circle/
├── src/
│   └── CircleAnimation.tsx   # 主组件
├── out/
│   └── video.mp4             # 渲染结果
└── package.json
\`\`\`

## 💻 核心代码

\`\`\`tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export const CircleAnimation = () => {
  const frame = useCurrentFrame();
  const left = interpolate(frame, [0, 150], [0, 1200]);
  
  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        position: 'absolute',
        left,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 80,
        height: 80,
        borderRadius: '50%',
        backgroundColor: '#3b82f6',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
      }} />
    </AbsoluteFill>
  );
};
\`\`\`

## 📊 输出参数

| 参数 | 值 |
|------|-----|
| 分辨率 | 1920x1080 |
| 帧率 | 30 fps |
| 时长 | 5 秒 |
| 文件大小 | 299 KB |
| 编码 | h264 |