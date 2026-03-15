import Image from "next/image";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-24 text-black overflow-hidden font-sans">
      
      {/* 1. 深度定制的渐变层 */}
      {/* from-indigo-200: 左上角淡紫色/靛蓝色 */}
      {/* via-white: 屏幕中心保持纯白，确保内容清晰 */}
      {/* to-green-800: 右下角深绿色，压住气场 */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-indigo-200 via-white to-green-800"></div>

      {/* 2. 增强对比的网格层 */}
      {/* 我们把网格线的颜色稍微调深一点（#065f4630），这样在深色背景处也能看清 */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#065f4620_1px,transparent_1px),linear-gradient(to_bottom,#065f4620_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>

      {/* 3. 内容层 */}
      <div className="z-10 max-w-5xl w-full text-center">
        <section>
          <h1 className="text-6xl font-bold mb-4 text-slate-900 tracking-tight animate-pulse">你好，我是 syw 👋</h1>
          <p className="text-xl text-slate-700 mb-8 font-medium">
            大一学生 / C++ 学习者 / 正在探索前端开发
          </p>
          
          <div className="flex gap-4 justify-center">
            <a 
              href="https://github.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-900 text-white rounded-full transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-[0_0_20px_rgba(15,23,42,0.5)] cursor-pointer"
            >
              我的 GitHub
            </a>
            <a 
              href="mailto:10255101582@stu.ecnu.edu.cn" 
              className="px-6 py-3 bg-white/40 backdrop-blur-md border border-white/20 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-[0_0_20px_rgba(15,23,42,0.5)] cursor-pointer"
            >
              10255101582@stu.ecnu.edu.cn
            </a>
          </div>
        </section>

        {/* 项目卡片 - 加入半透明磨砂玻璃效果 (backdrop-blur) */}
        <section className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="p-8 bg-white/40 backdrop-blur-md border border-white/20 rounded-3xl shadow-xl transition-all duration-500 hover:-translate-y-4 hover:rotate-1 hover:shadow-2xl hover:bg-white/60 cursor-default">
            <h3 className="text-2xl font-bold mb-3 text-green-900">C++ 项目 🚀</h3>
            <p className="text-slate-800">
              专注于 OJ 算法练习，目前正在攻克线性表与栈的相关题目。
            </p>
          </div>
          <div className="p-8 bg-white/40 backdrop-blur-md border border-white/20 rounded-3xl shadow-xl transition-all duration-500 hover:-translate-y-4 hover:rotate-1 hover:shadow-2xl hover:bg-white/60 cursor-default">
            <h3 className="text-2xl font-bold mb-3 text-indigo-900">个人网站 🌐</h3>
            <p className="text-slate-800">
              Bug 生产车间,会写50个bug的代码
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}