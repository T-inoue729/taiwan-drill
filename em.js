// 緊急フレーズ（内蔵データ。通信なしで表示）
const EMG=(()=>{
const TL='zh-TW',D={"tel": [["警察", 110], ["救急・消防", 119]], "rows": [["助けてください", "請幫幫我。", "qǐng bāng bāng wǒ。", "チンバンバンウォ。"], ["救急車を呼んでください", "請幫我叫救護車。", "qǐng bāng wǒ jiào jiù hù chē。", "チンバンウォジャオジウフーチョァ。"], ["警察を呼んでください", "請幫我報警。", "qǐng bāng wǒ bào jǐng。", "チンバンウォバオジン。"], ["病院に行きたいです", "我想去醫院。", "wǒ xiǎng qù yī yuàn。", "ウォシャンチュイーユエン。"], ["ここが痛いです", "我這裡很痛。", "wǒ zhè lǐ hěn tòng。", "ウォジョァリーヘントン。"], ["これにアレルギーがあります", "我對這個過敏。", "wǒ duì zhè gè guò mǐn。", "ウォドゥェイジョァゴァグォミン。"], ["パスポートをなくしました", "我的護照不見了。", "wǒ de hù zhào bú jiàn le。", "ウォドァフージャオブージエンロァ。"], ["財布を盗まれました", "我的錢包被偷了。", "wǒ de qián bāo bèi tōu le。", "ウォドァチエンバオベイトウロァ。"], ["道に迷いました", "我迷路了。", "wǒ mí lù le。", "ウォミールーロァ。"], ["トイレはどこですか", "請問洗手間在哪裡？", "qǐng wèn xǐ shǒu jiàn zài nǎ lǐ？", "チンウェンシーショウジエンザイナリー？"], ["この住所へ行ってください", "請到這個地址。", "qǐng dào zhè gè dì zhǐ。", "チンダオジョァゴァディージー。"], ["言葉がよく分かりません", "我不太會說中文。", "wǒ bú tài huì shuō zhōng wén。", "ウォブータイフェイシュォジョンウェン。"], ["日本語が話せる人はいますか", "有會說日文的人嗎？", "yǒu huì shuō rì wén de rén ma？", "ヨウフェイシュォリーウェンドァレンマ？"]]};
function open(){stop();lastSec=null;
 app.innerHTML=`<div class="bar"><a href="#" id="bk">← ホーム</a><span>緊急フレーズ</span></div>
<p>${D.tel.map(x=>`<a href="tel:${x[1]}" style="color:var(--ac);margin-right:16px">📞 ${x[0]} ${x[1]}</a>`).join('')}</p>${D.rows.map((e,i)=>`<button class="card" data-e="${i}"><b>${e[0]}</b><span lang="${TL}">${e[1]}</span></button>`).join('')}`;
 $('#bk').onclick=e=>{e.preventDefault();home()};
 document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>show(D.rows[+b.dataset.e]));scrollTo(0,0)}
function show([ja,t,py,kana],back=open,title='緊急フレーズ'){stop();
 app.innerHTML=`<div class="bar"><a href="#" id="bk">← 一覧</a><span>${title}</span></div><p>${ja}</p><div class="ko" lang="${TL}" style="font-size:2rem">${t}</div>
${py?`<div class="ka">${py}</div>`:''}${st.cfg.kana?`<div class="ka">${kana}</div>`:''}
<button class="next" id="big">📱 相手に大きく見せる</button><button class="play" id="s1">▶ 聞く</button><button class="play" id="s2">▶ ゆっくり</button>`;
 $('#bk').onclick=e=>{e.preventDefault();back()};
 $('#s1').onclick=()=>say(t,st.cfg.rate);$('#s2').onclick=()=>say(t,.6);
 $('#big').onclick=()=>{const d=document.createElement('div');d.lang=TL;d.style.cssText='position:fixed;inset:0;z-index:20;background:#fff;color:#000;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;overflow:auto;font-size:2.6rem;font-weight:700';d.textContent=t;d.onclick=()=>d.remove();hooks.push(()=>d.remove());document.body.appendChild(d)};scrollTo(0,0)}
return{open,show}})();
