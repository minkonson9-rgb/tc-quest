import {KEIGO_CATEGORIES} from './keigo.mjs?v=keigo1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function keigoRelations(scene,kind){
  const r=scene.keigo[kind];
  return `<aside class="keigo-relations" aria-label="動作の主体と敬意の方向の解説"><h3>${kind==='meaning'?'今聞いた言葉の関係':'正解の応答の関係'}</h3><dl>${[['実際の動作の主体',r.actor],['今の聞き手',r.listener],['敬意・丁寧さの方向',r.target],['使った敬語',r.form]].map(([label,value])=>`<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl><p class="keigo-contrast"><strong>間違えやすい違い</strong> ${esc(scene.keigo.contrast)}</p></aside>`;
}

export function keigoLanding(scenes,questions,records){
  const list=scenes.filter(s=>s.keigo),qs=questions.filter(q=>q.scene.keigo);
  const learned=qs.filter(q=>records[q.id]?.seen>0).length;
  return `<div class="keigo-training"><div class="page-heading"><div><span class="eyebrow muted">ADVANCED · KEIGO LISTENING</span><h1>尊敬語・謙譲語、誰を高める言葉でしょう？</h1><p>単語を覚えるところから一歩先へ。動作の主体と聞き手が変わる場面を聞きます。</p></div></div>
  <section class="panel keigo-intro"><div class="keigo-intro-heading"><div><span class="question-tag">Lv.4–5 · 敬語集中</span><h2>同じ部長、違う話し相手。</h2><p>社内で上司を高める言葉と、取引先に自社の上司を説明する言葉を区別します。似て聞こえる4つの選択肢から、主体と敬意の方向を判断してください。</p></div><div class="keigo-count"><strong>${qs.length}</strong><span>リスニング問題 · ${list.length}場面</span><small>${learned}問学習</small></div></div>
  <div class="keigo-start-actions"><button class="button primary" data-action="start" data-mode="keigo">敬語実践をまとめて聞く</button><button class="button secondary" data-action="start" data-mode="keigo-meaning">主体・高める相手の判断</button><button class="button secondary" data-action="start" data-mode="keigo-reply">日本語の応答を選んで聞く</button></div><p class="keigo-note">現在の学習レベルに関係なく、すぐに練習できます。会話と日本語の応答を音声で聞き、答えを選ぶと韓国語の関係解説を確認できます。</p></section>
  <div class="keigo-checklist" aria-label="敬語を選ぶ3つの基準"><div><span>01</span><strong>誰が動作しますか？</strong><p>話す・訪ねる・見る・伝えるといった動作をする人を先に探します。</p></div><div><span>02</span><strong>今、誰に話していますか？</strong><p>同じ上司でも、社内の同僚の前と取引先の前では表現が変わります。</p></div><div><span>03</span><strong>誰を高めますか？</strong><p>動作をする人、動作が向かう相手、聞き手を区別します。</p></div></div>
  <div class="section-line"><h2>迷いやすいところから選んで聞く</h2><a href="#review" class="text-button">間違いノートを見る</a></div><div class="keigo-topic-grid">${KEIGO_CATEGORIES.map((c,i)=>{const count=qs.filter(q=>q.scene.category===c.id).length;return `<article class="panel keigo-topic"><span class="eyebrow muted">FOCUS ${String(i+1).padStart(2,'0')} · ${count}問</span><h2>${esc(c.name.replace('敬語 · ',''))}</h2><p>${esc(c.description)}</p><p class="keigo-topic-example" lang="ja">${['社内の部長 ／ お客様に話す弊社の部長','お持ちします ／ お持ちになります','ご説明いただく ／ ご説明くださる'][i]}</p><button class="button secondary" data-action="category" data-id="${c.id}">このテーマで8問聞く</button></article>`;}).join('')}</div>
  <section class="panel keigo-rules"><h2>「謙譲語＝必ず自分がする動作」と考えるだけでは不十分です。</h2><p>お客様に自社の部長の動作を話すときにも、謙譲表現を使うことがあります。また「ご説明いただく」は、実際に説明するのは相手で、自分はその説明を受ける構造です。「参る・申す・おる」は、聞き手に自分側のことを丁寧に伝えます。</p><p>各問題は、示された会社・相手・目的を基準に答えが一つになるよう作っています。実際の会話の話し方は、関係や慣習によって変わることがあります。</p><div class="keigo-source-links"><a href="#guide" class="text-button">敬語の基本ガイド</a><a href="https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/index.html" target="_blank" rel="noopener noreferrer" class="text-button">概念の参考 · 文化庁</a></div></section></div>`;
}
