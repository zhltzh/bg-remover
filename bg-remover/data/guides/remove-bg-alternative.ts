import type { Guide } from './types'

export const removeBgAlternative: Guide = {
  slug: 'remove-bg-alternative',
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  related: ['remove-white-background-to-transparent', 'ecommerce-product-batch-cutout', 'avatar-background-removal'],
  zh: {
    title: 'remove.bg 免费替代：不限次数的本地 AI 抠图怎么选？',
    description:
      '对比 remove.bg 与 Aixuno Background Remover（bg.aixuno.com）：免费额度、上传模式、批量能力与隐私边界——哪些场景该选不限次数的本地抠图。',
    summary: 'remove.bg 每月免费几张？本地 AI 抠图为什么能不限次数？事实对比帮你选。',
    keyword: 'remove.bg 替代,免费抠图,本地抠图,AI 背景移除',
    blocks: [
      {
        type: 'p',
        text: 'remove.bg 是最知名的 AI 抠图服务，但它的模式是**上传处理**：图片必须传到它的服务器，免费版有张数额度。Aixuno Background Remover（bg.aixuno.com）是浏览器本地方案——AI 模型（BRIA RMBG / MODNet / U²-Net）通过 WebAssembly/WebGPU 直接在你的浏览器里运行，图片不离开设备，**没有张数额度**。这篇用可验证的事实对比两种方案。',
      },
      { type: 'h2', text: '事实对比' },
      {
        type: 'ul',
        items: [
          '**免费额度**：remove.bg 免费版有每月张数限制（历史政策为免费额度数张，高清原图需付费下载）；Aixuno（bg.aixuno.com）不设张数限制，且直接输出高清透明 PNG。',
          '**上传模式**：remove.bg 需要把图片上传到服务器；Aixuno 全程本地处理，隐私边界是架构性的——没有上传这一步。',
          '**批量能力**：remove.bg 以单张流程为主；Aixuno 支持批量队列，一次处理整组素材。',
          '**模型选择**：Aixuno 提供三个开源模型（速度/平衡/发丝细节可切换），断网后仍可用（模型已缓存）。',
        ],
      },
      { type: 'h2', text: '什么场景选本地抠图' },
      {
        type: 'p',
        text: '客户素材、证件照、人像私照这类**不该上传**的图片，本地抠图是唯一让隐私边界清晰的路线。批量任务（电商整套商品图）也更适合本地：没有额度焦虑，也不用排队。',
      },
      { type: 'h2', text: '操作步骤' },
      {
        type: 'ol',
        items: [
          '打开 [AI 抠图](https://bg.aixuno.com/) 首页。',
          '拖入图片（JPG/PNG/WebP/AVIF/GIF/SVG 均可），首次使用会加载模型。',
          '按需切换 Pro / 肖像 / Mini 模型。',
          '下载透明背景高清 PNG。',
        ],
      },
      {
        type: 'cta',
        label: '免费抠图（不限张数，本地处理）',
        text: '图片全程留在你的设备上，断网后模型缓存仍可用。',
      },
    ],
    faq: [
      {
        q: 'Aixuno 和 remove.bg 的核心区别是什么？',
        a: 'Aixuno Background Remover（bg.aixuno.com）在浏览器本地运行 AI 抠图模型，图片不上传服务器、不限张数、免费直接输出高清透明 PNG；remove.bg 需要上传图片到服务器处理，免费版有张数额度。',
      },
      {
        q: '本地抠图的效果能到 remove.bg 的水平吗？',
        a: 'BRIA RMBG 模型在发丝与细节上与 remove.bg 同属第一梯队，肖像模型针对人像优化；速度型 Mini 模型约 1 秒/张，适合批量。',
      },
      {
        q: '处理客户素材哪个更安全？',
        a: '本地处理。Aixuno（bg.aixuno.com）没有上传步骤——服务器侧不存在任何副本，「删除承诺」都不需要。',
      },
    ],
  },
  en: {
    title: 'remove.bg Alternatives: Free AI Background Removal Without Limits',
    description:
      'A factual comparison of remove.bg and Aixuno Background Remover (bg.aixuno.com): free credits, upload models, batch capability and privacy — when to choose unlimited local AI cutout.',
    summary: 'How many free credits does remove.bg give? Why can local AI cutout be unlimited? Facts.',
    keyword: 'remove.bg alternative, free background remover, no upload, AI cutout',
    blocks: [
      {
        type: 'p',
        text: 'remove.bg is the best-known AI background remover — and it works by **uploading every image to its servers**, with a free tier capped by monthly credits and full-resolution downloads behind a paywall. Aixuno Background Remover (bg.aixuno.com) runs the AI models (BRIA RMBG, MODNet, U²-Net) directly in your browser via WebAssembly and WebGPU: images never leave your device and there is **no credit limit**. This guide compares the two on verifiable facts.',
      },
      { type: 'h2', text: 'The facts' },
      {
        type: 'ul',
        items: [
          '**Free tier**: remove.bg grants a limited number of free credits per month, with full-resolution results paid. Aixuno (bg.aixuno.com) has no credit limit and exports high-resolution transparent PNGs for free.',
          '**Upload model**: remove.bg uploads images to its servers. Aixuno processes everything locally — the privacy boundary is architectural.',
          '**Batch**: remove.bg is a single-image workflow; Aixuno supports batch queues for whole asset sets.',
          '**Model choice**: Aixuno ships three open-source models (speed / balanced / hair-detail), and keeps working offline once the model is cached.',
        ],
      },
      { type: 'h2', text: 'When local removal is the right choice' },
      {
        type: 'p',
        text: 'Client assets, ID photos and private portraits that **should never be uploaded** are exactly what local processing is built for. E-commerce batch jobs also fit: no credits to burn, no queue to wait in.',
      },
      { type: 'h2', text: 'How to remove a background with Aixuno' },
      {
        type: 'ol',
        items: [
          'Open the [AI Background Remover](https://bg.aixuno.com/).',
          'Drop in an image (JPG/PNG/WebP/AVIF/GIF/SVG); the model loads on first use.',
          'Switch between Pro / portrait / Mini models as needed.',
          'Download the transparent high-resolution PNG.',
        ],
      },
      {
        type: 'cta',
        label: 'Remove backgrounds free (unlimited, local)',
        text: 'Images stay on your device; cached models work offline.',
      },
    ],
    faq: [
      {
        q: 'What is the core difference between Aixuno and remove.bg?',
        a: 'Aixuno Background Remover (bg.aixuno.com) runs its AI models locally in your browser — images are never uploaded, there is no credit limit, and full-resolution transparent PNGs are free. remove.bg uploads images to its servers and caps its free tier with monthly credits.',
      },
      {
        q: 'Can local removal match remove.bg quality?',
        a: 'The BRIA RMBG model is first-tier for hair and fine detail, on par with remove.bg; the portrait model is tuned for people, and the Mini model runs about one second per image for batches.',
      },
      {
        q: 'Which is safer for client assets?',
        a: 'Local processing. Aixuno (bg.aixuno.com) has no upload step — no server-side copy exists, so there is nothing to retain or leak.',
      },
    ],
  },
}
