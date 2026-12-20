<template>
  <!-- 顶部跨站条：让访客一眼看到 Aixuno 的其他工具，当前站高亮 -->
  <nav :aria-label="$t('network.aria')" class="border-b border-gray-200 bg-white">
    <div class="mx-auto flex max-w-6xl items-center gap-1.5 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
      <a
        href="https://aixuno.com/"
        aria-label="Aixuno"
        title="Aixuno"
        class="mr-1 shrink-0 text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-blue-600 transition-colors"
      >
        Aixuno
      </a>
      <component
        :is="site.id === CURRENT ? 'span' : 'a'"
        v-for="site in SITES"
        :key="site.id"
        v-bind="site.id === CURRENT ? { 'aria-current': 'page' } : { href: site.href }"
        class="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 transition-colors"
        :class="
          site.id === CURRENT
            ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
            : 'border-transparent text-gray-600 hover:border-gray-200 hover:bg-gray-50 hover:text-gray-900'
        "
      >
        <span
          class="inline-grid h-5 min-w-[26px] shrink-0 place-items-center rounded bg-gradient-to-br px-1 text-[10px] font-bold leading-none text-white"
          :class="site.tone"
          >{{ site.mark }}</span
        >
        <span class="whitespace-nowrap text-xs font-semibold">{{ $t(`network.${site.id}`) }}</span>
      </component>
    </div>
  </nav>
</template>

<script setup lang="ts">
// 跨站入口：五个站点互相跳转，当前站以静态标签呈现。
// 标签文案走 i18n network.* 命名空间，随页面语言本地化。
const SITES = [
  { id: 'markdown', href: 'https://md.aixuno.com/', mark: 'MD', tone: 'from-amber-400 to-orange-500' },
  { id: 'image', href: 'https://image.aixuno.com/', mark: 'IMG', tone: 'from-fuchsia-500 to-pink-500' },
  { id: 'compress', href: 'https://compress.aixuno.com/', mark: 'ZIP', tone: 'from-sky-500 to-emerald-500' },
  { id: 'pdf', href: 'https://pdf.aixuno.com/', mark: 'PDF', tone: 'from-rose-500 to-red-500' },
  { id: 'bg', href: 'https://bg.aixuno.com/', mark: 'BG', tone: 'from-violet-500 to-indigo-500' },
  { id: 'scan', href: 'https://scan.aixuno.com/', mark: 'DOC', tone: 'from-blue-500 to-blue-700' },
  { id: 'idphoto', href: 'https://aixuno.com/', mark: 'ID', tone: 'from-pink-500 to-rose-500' },
  { id: 'restore', href: 'https://restore.aixuno.com/', mark: 'FIX', tone: 'from-indigo-500 to-indigo-700' },
  { id: 'watermark', href: 'https://watermark.aixuno.com/', mark: 'WM', tone: 'from-cyan-500 to-blue-600' },
  { id: 'devtools', href: 'https://devtools.aixuno.com/', mark: 'DT', tone: 'from-teal-500 to-teal-700' },
]

const CURRENT = 'bg'
</script>
