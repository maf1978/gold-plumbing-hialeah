# gold-plumbing-hialeah · Hawk Guru demo

[English](https://hswf-gold-plumbing-demo.marcos-ferrero001.workers.dev/) · [Español](https://hswf-gold-plumbing-demo.marcos-ferrero001.workers.dev/es/)

Isolated demo sources for Cloudflare Workers. Site files, SEO and the normal build are unchanged. Use Node 22.12+ and Git. Run from a fresh full clone named gold-plumbing-hialeah. Choose an empty sibling directory for the build.

~~~sh
mkdir ../preview-gold-plumbing
git clone --no-hardlinks . ../preview-gold-plumbing/gold-plumbing-hialeah
cd ../preview-gold-plumbing/gold-plumbing-hialeah
git checkout --detach 16aaae536b6a7fd1aa4ea4a6d4473763bfee1acd
npm ci && npm run build
cd ..
cp -R ../gold-plumbing-hialeah/.github/hawk-demo/. .
node assemble.cjs
~~~

Output from the preview directory is public-gold-plumbing. Only the isolated demo Worker is intended to receive it. Keep noindex and Hawk Guru routing out of production.
