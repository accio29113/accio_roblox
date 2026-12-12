const main = document.querySelector('#main');
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const options = (values, selected) => values.map(value => `<option ${value === selected ? 'selected' : ''}>${esc(value)}</option>`).join('');
const levels = ['初級','中級','上級'];
const symbols = ['◈','⌘','♫','▣','⚙','〈/〉'];
const filter = {query:'',category:'',level:''};
let catalog, dispose = () => {};
let favorites;
try { favorites = new Set(JSON.parse(localStorage.getItem('accio-guide-favorites') || '[]')); }
catch { favorites = new Set(); }

function refresh() { catalog = window.ACCIO_CATALOG; }
function favoriteButton(guide) {
  const saved = favorites.has(guide.id);
  return `<button type="button" class="btn" data-favorite="${guide.id}" aria-pressed="${saved}" aria-label="${esc(guide.title)}のお気に入り">${saved ? '★ 保存済み' : '☆ 保存'}</button>`;
}
function cards(guides) {
  return guides.map(guide => `<article class="card"><div class="kicker">${esc(guide.category)}</div><h3><a href="#guide/${guide.id}">${esc(guide.title)}</a></h3><p>${esc(guide.summary)}</p><div class="card-bottom"><span class="badge">${esc(guide.level)}</span>${favoriteButton(guide)}</div></article>`).join('');
}
function normalize(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0)-96));
}
function home(favoriteOnly) {
  const allCategories = Object.keys(catalog.categories);
  main.innerHTML = (favoriteOnly ? `<section class="panel"><div class="eyebrow">MY COLLECTION</div><h1>お気に入り</h1><p>このブラウザに保存した制作ガイドです。</p></section>` : `<section class="hero"><div class="orb" aria-hidden="true"></div><div class="eyebrow">ACCIO ／ STUDIO LAB</div><h1>アクシオ<br>Roblox制作ガイド</h1><p>「ドアを開けたい」「音を鳴らしたい」。<br>作りたいことから、手順と Luau コードを探そう。</p><span class="guidecount">${catalog.guides.length} 本の制作ガイド</span></section>`) + `
  <section class="section" id="search-area"><div class="section-head"><div><div class="eyebrow">FIND A GUIDE</div><h2>作りたいことを探す</h2></div><span id="count" class="muted" aria-live="polite"></span></div>
  <div class="filters"><label class="field">キーワード<input id="query" type="search" placeholder="例：触ると、ドア、近づくと" value="${esc(filter.query)}"></label>
  <label class="field">カテゴリー<select id="category"><option value="">すべて</option>${options(allCategories,filter.category)}</select></label>
  <label class="field">難易度<select id="level"><option value="">すべて</option>${options(levels,filter.level)}</select></label></div>
  <div class="grid" id="results"></div></section>` + (favoriteOnly ? '' : `
  <section class="section"><div class="eyebrow">EXPLORE</div><h2>カテゴリーから探す</h2><div class="grid">
  ${allCategories.map((category,index) => `<button type="button" class="card category" data-category="${esc(category)}"><span>${symbols[index % symbols.length]}　${catalog.guides.filter(g => g.category===category).length} 件掲載</span><strong>${esc(category)}</strong><p>${esc(catalog.categories[category])}</p></button>`).join('')}
  </div><p class="notice">カテゴリー内のテーマは順次追加します。</p></section>
  <section class="section panel"><h2>作品を作るときの約束</h2><p>Toolbox のモデルを使う前に、Explorer で中のスクリプトを確認しよう。作品・画像・音楽は、使用する権利と体験への利用許可を確認して使おう。公開前にコンテンツ成熟度とアクセス設定も確認しよう。</p>
  <div class="chips"><a href="https://create.roblox.com/docs/scripting/locations" target="_blank" rel="noopener">スクリプトの配置と種類 ↗</a><a href="https://create.roblox.com/docs/production/publishing/publish-experiences-and-places" target="_blank" rel="noopener">体験の公開設定 ↗</a></div></section>`);
  const results = document.querySelector('#results');
  function apply() {
    const terms = normalize(filter.query).trim().split(/\s+/).filter(Boolean);
    const found = catalog.guides.filter(g => {
      const haystack = normalize([g.title,g.summary,g.tags,g.category,g.explanation].join(' '));
      return (!favoriteOnly || favorites.has(g.id)) && (!filter.category || g.category===filter.category)
        && (!filter.level || g.level===filter.level) && terms.every(term => haystack.includes(term));
    });
    document.querySelector('#count').textContent = found.length+' 件';
    results.innerHTML = Object.keys(catalog.categories).map(category => {
      const group = found.filter(g => g.category === category);
      return group.length ? `<h3 class="guide-group">${esc(category)}</h3>` + cards(group) : '';
    }).join('') || '<p class="muted">条件に合うガイドはありません。キーワードや絞り込みを変えてみよう。</p>';
  }
  for (const key of ['query','category','level']) {
    const el = document.getElementById(key);
    el.addEventListener(key === 'query' ? 'input' : 'change', () => {filter[key]=el.value;apply();});
  }
  main.querySelectorAll('[data-category]').forEach(button => button.onclick = () => {
    filter.category=button.dataset.category;
    filter.query=filter.level='';
    home(false);
    document.querySelector('#query').focus();
  });
  apply();
  if (favoriteOnly) main.addEventListener('favoritechange',apply,false);
  dispose = () => main.removeEventListener('favoritechange',apply);
}
function textPanel(title, value) {
  return `<section class="panel"><h2>${title}</h2><p>${esc(value || '準備中です。')}</p></section>`;
}
function detail(guide) {
  if (!guide) {main.innerHTML='<p>制作ガイドが見つかりません。</p><a href="#home">ホームへ戻る</a>';return;}
  const g = guide;
  const related = catalog.guides.filter(item => item.id !== g.id && item.category===g.category).slice(0,3);
  main.innerHTML = `<div class="detail"><a href="#home">← ガイド一覧へ</a><div class="section"><div class="kicker">${esc(g.category)}　<span class="badge">${esc(g.level)}</span></div><h1>${esc(g.title)}</h1><p>${esc(g.summary)}</p>${favoriteButton(g)}</div>
  ${g.image ? `<section class="panel"><img src="${esc(g.image)}" alt="制作ガイドの参考画像"></section>` : ''}
  ${textPanel('必要なオブジェクト',g.objects)}${textPanel('Explorer 内の配置場所',g.placement)}
  <section class="panel"><h2>制作手順</h2><ol>${g.steps.map((step,i) => `<li>${esc(step)}</li>`).join('')}</ol></section>
  <section class="panel"><div class="section-head"><h2>Luau スクリプト</h2><button id="copy" type="button" class="btn" ${g.code?'':'disabled'}>コードをコピー</button></div><pre class="codebox"><code>${esc(g.code || '準備中です。')}</code></pre><div id="copy-status" class="notice" role="status"></div></section>
  ${textPanel('コードの解説',g.explanation)}${textPanel('動作確認',g.test)}${textPanel('よくある失敗と対処法',g.troubleshoot)}
  <section class="panel"><h2>スクリプトの種類</h2><p>Script は配置場所と RunContext に応じてサーバーまたはクライアントで動きます。LocalScript はプレイヤー側で動きます。ModuleScript は require で呼び出すと、呼び出し元のサーバーまたはクライアントで動きます。</p>
  ${g.source ? `<a href="${esc(g.source)}" target="_blank" rel="noopener">このガイドの公式資料 ↗</a>` : ''}<p class="notice">Roblox Studioでのサンプル実行は未確認です。</p></section>
  <section class="section"><h2>関連する制作ガイド</h2><div class="grid">${cards(related) || '<p class="muted">同じカテゴリーのガイドは追加予定です。</p>'}</div></section></div>`;
  document.querySelector('#copy').onclick = async () => {
    try {await navigator.clipboard.writeText(g.code);document.querySelector('#copy-status').textContent='コードをコピーしました。';}
    catch {document.querySelector('#copy-status').textContent='コピーできませんでした。コードを選択してコピーしてください。';}
  };

}
function route() {
  dispose();
  dispose=()=>{};
  const path=location.hash.slice(1);
  if (path.startsWith('guide/')) detail(catalog.guides.find(g=>g.id===path.slice(6)));
  else home(path==='favorites');
  window.scrollTo(0,0);
}
main.addEventListener('click',event=>{
  const button=event.target.closest('[data-favorite]');
  if (!button) return;
  const id=button.dataset.favorite;
  const saved=!favorites.has(id);
  if (saved) favorites.add(id);else favorites.delete(id);
  try {localStorage.setItem('accio-guide-favorites',JSON.stringify([...favorites]));}
  catch {alert('このブラウザではお気に入りを保存できません。');}
  main.querySelectorAll('[data-favorite]').forEach(el=>{
    if(el.dataset.favorite===id) {el.textContent=saved?'★ 保存済み':'☆ 保存';el.setAttribute('aria-pressed',String(saved));}
  });
  main.dispatchEvent(new Event('favoritechange'));
});
document.querySelectorAll('.bar nav a').forEach(link=>link.addEventListener('click',()=>{
  filter.query=filter.category=filter.level='';
  if (location.hash === link.hash && catalog) route();
}));
try {
  refresh();
  window.addEventListener('hashchange',route);
  route();
} catch(err) {
  main.innerHTML=`<p class="error" role="alert">教材を読み込めませんでした。ページを更新してください。 ${esc(err.message)}</p>`;
}
