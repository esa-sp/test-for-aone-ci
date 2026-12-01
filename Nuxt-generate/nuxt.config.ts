// 与官方 nuxt 模板一致：不设置 static target/preset，只靠 scripts.build = "nuxt generate" 产出纯静态站点
export default defineNuxtConfig({
  devtools: { enabled: false }
});
