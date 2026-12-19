(()=>{
  const params=new URLSearchParams(location.search);
  const lang=params.get('lang')==='en'?'en':'ja';
  document.documentElement.lang=lang;
  // Keep the official static canonical. Current query-language views are only
  // partially translated; do not advertise them as complete hreflang alternates.

  const dictionary={
    'LINEマンガ ↗':'LINE Manga ↗',
    'すももちゃん日記':'Sumomo’s Diary',
    '開発ブログ':'Development Blog',
    '応募受付は終了しました。ご参加ありがとうございました。':'Entries are closed. Thank you for taking part!',
    'アイコンプレゼント企画（応募受付終了）':'Icon Giveaway (Entries Closed)',
    'おにくさんのイラストやドット絵アイコンが当たる企画は、11月15日に応募受付を終了しました。':'Entries for Oniku’s illustrated and pixel-art icon giveaway closed on November 15.',
"にくねこアニメ":"Nikuneko Animation",
"にくねこアニメ | にくねこスタジオ":"Nikuneko Animation | Nikuneko Studio",
"おにくとねこ、しいたけたちの、ちょっとおかしな毎日。":"A slightly unusual everyday life with Oniku, the cat and Shiitake.",
"たのしい！にくねこの日常！":"The Fun Everyday Life of Nikuneko!",
"しいたけにおごってもらっちゃった":"Shiitake Treated Us!",
"刺身にたんぽぽをのせて、お給料をもらった猫とおにく。":"The cat and Oniku earn their wages placing dandelions on sashimi.",
"テレビの演説を聞いて、今度は株式投資も始めてみたけれど……。":"After hearing a speech on TV, they try investing in stocks, but…",
"働いて、投資して、最後は？":"Work, invest… and what happens in the end?",
"YouTubeで見る・感想をコメントする ↗":"Watch and comment on YouTube ↗",
"YouTubeでも、にくねこ。":"More Nikuneko on YouTube.",
"ほかの動画やゲームの紹介も、公式チャンネルで。":"Find more videos and game previews on our official channel.",
"公式チャンネルを見る ↗":"Visit our official channel ↗",
"動画はYouTubeの埋め込みプレーヤーを使用しています。":"This video uses the embedded YouTube player.",
    'キミはAI画像を':'CAN YOU SPOT',
    '見破れるか？':'THE AI IMAGE?',
    'クイズ 中級編':'QUIZ — INTERMEDIATE',
    '指標から先物まで、株の知識を3択でチェック！':'Test stock-market knowledge from ratios to derivatives!',
    '← 難易度選択':'← CHOOSE A LEVEL',
    'おにく':'Oniku',
    'にくねこスタジオ | おにく氏デザインのゲームとショップ':'Nikuneko Studio | Games and Goods by Oniku',
    'ゲーム一覧 | にくねこスタジオ':'Games | Nikuneko Studio','ギャラリー | にくねこスタジオ':'Gallery | Nikuneko Studio','ブログ | にくねこスタジオ':'Blog | Nikuneko Studio','GOODS | にくねこスタジオ':'Goods | Nikuneko Studio','AI or NOT? | にくねこスタジオ':'AI or NOT? | Nikuneko Studio','走れ！おにく！ | にくねこスタジオ':'Run, Oniku! | Nikuneko Studio',
    'ゲームを見る ↗':'VIEW GAMES ↗','ゲーム一覧を見る ↗':'VIEW ALL GAMES ↗','ショップを見る ↗':'VISIT SHOP ↗','ブログを見る ↗':'READ THE BLOG ↗','ギャラリーを見る ↗':'VIEW GALLERY ↗',
    'にくねこスタジオは、おにく氏デザインのゲームやオリジナルアイテムを公開していきます。':'Nikuneko Studio creates games and original goods designed by Oniku.',
    '旧名：にくねこ企画':'Former name: にくねこ企画',
    '公開中のゲームはこちら。新しい作品も追加していきます。':'Play our browser games. More titles are on the way.',
    'にくねこスタジオのショップは SUZURI でご覧いただけます。':'Nikuneko Studio goods are available on SUZURI.','にくねこスタジオのおすすめグッズを、写真と一緒に紹介しています。':'Browse a visual selection of Nikuneko Studio goods.','グッズを見る ↗':'VIEW GOODS ↗',
    'ゲームづくりやキャラクターについての制作日記です。':'Development notes about our games and characters.',
    'にくねこスタジオのキャラクターやイラストを集めました。':'A collection of Nikuneko Studio characters and illustrations.',
    'にくねこスタジオは、おにく氏がデザインするゲームやショップのアイテムを公開していきます。':'Nikuneko Studio publishes games and shop items designed by Oniku.',
    'にくねこスタジオが制作したオリジナルコンテンツの著作権は、にくねこスタジオに帰属します。ゲーム内の一部素材は各製作者様に帰属し、規約を遵守して使用しています。':'Original content created by Nikuneko Studio is owned by Nikuneko Studio. Some game assets belong to their respective creators and are used under their applicable terms.',
    "おにく氏のデザイン及びイラストの著作権は、おにく氏に帰属します。にくねこスタジオは、おにく氏の許諾を受けてこれらを利用しています。":"Copyright in the designs and illustrations by Oniku belongs to Oniku. Nikuneko Studio uses them with Oniku’s permission.",
    'お問い合わせは':'Contact us via','までご連絡ください。':'.','公式 X（@nikunekokikaku）':'our official X account (@nikunekokikaku)',
    'にくねこスタジオのゲーム':'Nikuneko Studio Games','公開中のゲーム':'NOW PLAYING','作品が増えたらここに追加していきます。':'New titles will be added here.',
    '俺が売ったら、':'The Moment I Sell,','あがった。':'It Goes Up.','下がる株価、増える含み損。ナンピンする？損切りする？売却後に相場の答え合わせができる、最大3分のブラウザ株ゲーム。':'A three-minute browser stock game. Average down or cut your losses, then reveal what the market did after you sold.',
    'ゲームで遊ぶ ↗':'PLAY NOW ↗','今月の利益TOP 3':'TOP 3 PROFITS THIS MONTH','先月の確定利益TOP 3':'FINAL TOP 3 PROFITS LAST MONTH','ランキングを読み込み中です。':'Loading rankings…','読み込み中…':'Loading…',
    '飛べ！おにく！':'Fly, Oniku!','おにくを飛ばして遊ぶ、ブラウザゲーム。':'A browser game where Oniku takes flight.','走れ！おにく！':'Run, Oniku!','ジャンプとしゃがみで障害物をよけて走る、ブラウザゲーム。':'Run, jump, and duck past obstacles.','今月のTOP 3':'TOP 3 THIS MONTH','先月の確定TOP 3':'FINAL TOP 3 LAST MONTH',
    '画像を見て、AIで作られたものか見破る10問クイズ。':'A 10-question quiz: can you spot the AI-generated images?','先月のランキングを公開':'Last month’s rankings are out','各ゲームの確定結果を読み込み中です。':'Loading final results for each game…','Xで先月の結果を共有 ↗':'SHARE LAST MONTH’S RESULTS ON X ↗','次のゲームも準備中。ときどきのぞきに来てくださいね。':'More games are in development. Check back soon!',
    'にくねこスタジオのなかまたち':'Friends of Nikuneko Studio',"やわらかなイラスト":"Soft Illustrations","ドット絵":"Pixel Art","動くドット絵":"Pixel Animation","カラフルな人物画":"Colorful Portraits","モノクロ・ダークアート":"Monochrome & Dark Art",'おにく氏がデザインしたキャラクターやイラストを集めました。':'Characters and illustrations designed by Oniku.','作品はこれからも増えていきます。':'More artwork is coming soon.','公式Xを見る ↗':'VIEW OFFICIAL X ↗',
    'にくねこスタジオの制作日記':'Nikuneko Studio Devlog','ゲームづくりのこと、キャラクターのこと、にくねこスタジオの日々をお届けします。':'Stories about game development, characters, and daily life at Nikuneko Studio.','2026東京ゲームショウへ行ってきた。':'We Visited Tokyo Game Show 2026','会場で感じた、ゲーム展示とプロモーションの変化。':'Thoughts on how game exhibitions and promotion are changing.','記事を読む ↗':'READ ARTICLE ↗','おにくnote':'Oniku on note','おにくの作品や活動をnoteでご紹介。':'See Oniku’s work and activities on note.','おにくnoteを見る ↗':'VIEW ONIKU’S NOTE ↗','スタジオからのお知らせ':'Studio News','新作やサイト更新についてのお知らせ。':'News about new releases and site updates.','記事準備中':'COMING SOON','記事はこれから追加していきます。':'More articles are coming soon.','更新のお知らせは':'For updates, follow','公式X':'our official X account','をご覧ください。':'.',
    'いつもの暮らしに、にくねこスタジオのなかまたちを。おすすめの8アイテムを集めました。':'Bring the friends of Nikuneko Studio into everyday life. Here are eight of our favorite items.','SUZURIで全商品を見る ↗':'VIEW ALL ITEMS ON SUZURI ↗','気になるアイテムから直接商品ページへ':'Open any item to go straight to its product page.','ハチワレねこ':'Tuxedo Cat','（爆益祈願）':'(Profit Prayer)','バッグやポーチにつけられる、株クラ気分のお守り。':'A stock-market-inspired charm for your bag or pouch.','ドット絵 ねこ':'Pixel Cat','小さなドット絵ねこを楽しめる、毎日に合わせやすいTシャツ。':'An everyday T-shirt featuring a tiny pixel cat.','ロゴ・ランダム':'Random Logo','お部屋にスタジオの空気を加える、ロゴ柄クッション。':'A logo-pattern cushion that brings the studio into your room.','（ドットークロー柄）':'(Pixel Claw Pattern)','おにくを大胆に楽しめる、にぎやかな総柄Tシャツ。':'A lively all-over shirt packed with Oniku.','やる気しかないねこ':'The Highly Motivated Cat','（はちわれ）':'(Tuxedo)','ひと息つく時間にも、やる気をそっと添えるタンブラー。':'A tumbler that adds a little motivation to every break.','（ドット・ノーマル）':'(Pixel · Normal)','コーヒーやお茶の時間を見守る、定番のおにくマグ。':'A classic Oniku mug for coffee and tea time.','かに':'Crab','しっかりした生地で楽しむ、存在感のあるかにTシャツ。':'A bold crab design on a sturdy heavyweight T-shirt.','ねこー威嚇ー':'Hissing Cat','背中を丸めて威嚇するねこを描いた、ライトウェイトTシャツ。':'A lightweight T-shirt featuring a cat arching its back and hissing.','商品を見る ↗':'VIEW ITEM ↗','もっと見る？':'WANT MORE?','ほかのキャラクターやアイテムも、SUZURIのショップで公開しています。':'Find more characters and items in our SUZURI shop.','グッズ一覧へ ↗':'VIEW ALL GOODS ↗',
    '← ゲーム一覧':'← GAMES','キミはAI画像を\n見破れるか？':'CAN YOU SPOT\nTHE AI IMAGE?','表示される画像が「AI画像」か「AIじゃない」かを選ぼう。全10問、回答後に正解がわかります。':'Choose whether each image is AI-generated or not. You will see the answer after each of 10 questions.','鑑定スタート':'START','この画像はAIで作られている？':'Was this image made with AI?','AI画像':'AI IMAGE','AIじゃない':'NOT AI','次の画像へ':'NEXT IMAGE','もう一度挑戦':'TRY AGAIN','Xで結果を共有':'SHARE ON X','ゲーム一覧へ戻る':'BACK TO GAMES','使用画像の権利は各権利者に帰属します。':'Image rights belong to their respective owners.',
    '正解！':'Correct!','不正解… 正解は「AI画像」':'Not quite — the answer is “AI image.”','不正解… 正解は「AIじゃない」':'Not quite — the answer is “Not AI.”','結果を見る':'VIEW RESULTS','AI画像です。生成AIによって制作された画像です。':'This image was created with generative AI.','AIではありません。写真または人の手で制作された画像です。':'This is not AI-generated. It is a photograph or a human-made image.','完全鑑定！':'Perfect Eye!','AIも人の作品も、すべて見破りました。':'You spotted every AI and human-made image.','鋭いAIハンター':'Sharp AI Hunter','かなりの鑑定眼です。わずかな違和感も見逃しません。':'Excellent instincts—you catch even subtle clues.','なかなかの鑑定眼':'A Keen Eye','AIのクセが少しずつ見えてきています。':'You are starting to recognize the patterns of AI.','見分けは五分五分':'A 50–50 Eye','画像の世界は奥深い。もう一度なら結果が変わるかも？':'Images are tricky. Try again and you may do better!','AIに化かされた！':'Fooled by AI!','見た目だけで判断するのは難しい。リベンジしてみよう！':'Looks can be deceptive. Time for a rematch!',
    'もう一度':'TRY AGAIN','タイトル':'TITLE','Xで共有':'SHARE ON X','ハイスコア登録':'SUBMIT SCORE','走れ！月間ランキングを見る':'VIEW MONTHLY RANKINGS','↑ ジャンプ':'↑ JUMP','↓ しいたけ':'↓ SHIITAKE','↑ / Space：ジャンプ　　↓：しいたけを投げる　　タイトルではおにくを押してスタート':'↑ / Space: Jump　　↓: Throw shiitake　　Press Oniku on the title screen to start',
    'にくねこクイズ | にくねこスタジオ':'Nikuneko Quiz | Nikuneko Studio','にくねこ':'NIKUNEKO','クイズ':'QUIZ','4つの選択肢から正解を選ぼう！':'Choose the correct answer from four options!','クイズスタート':'START QUIZ','次の問題へ':'NEXT QUESTION',
    '株の常識クイズ 初級編 | にくねこスタジオ':'Stock Market Basics Quiz: Beginner | Nikuneko Studio','株の常識':'STOCK MARKET','クイズ 初級編':'QUIZ — BEGINNER','株の常識クイズ 初級編':'Stock Market Basics Quiz — Beginner','株の常識クイズ':'Stock Market Basics Quiz','初級編':'Beginner','あなたは何問わかる？ 株の知識を4択でチェック！':'How much do you know? Test your stock-market basics!','倒産、配当、空売りなど、株式の基礎知識を楽しく学べる4択クイズ。全20問から毎回10問をランダム出題。':'A four-choice quiz covering stock-market basics such as bankruptcy, dividends, and short selling. Each game selects 10 of 20 questions at random.','※一般的な学習用クイズです。個別の投資助言ではありません。':'For general educational purposes only; not individual investment advice.',
    '利用規約':'Terms of Use','プライバシーポリシー':'Privacy Policy','ホームへ戻る':'Back to Home','制定日：2026年10月11日':'Effective: October 11, 2026','Webサイト利用規約':'Website Terms of Use'
  };

  const englishLegal={
    '/terms/':`<p class="eyebrow">TERMS OF USE</p><h1>Website Terms of Use</h1><p class="date">Effective: October 11, 2026</p><p class="intro">These Terms govern use of the official website operated by Nikuneko Studio (the “Studio”). By using this website, you agree to these Terms.</p>
    <section class="legal-section"><h2>Article 1 — Scope</h2><p>These Terms apply to browsing this website and using its content and services. External services linked from this website may be governed by their own terms.</p></section>
    <section class="legal-section"><h2>Article 2 — Intellectual Property</h2><ol><li>Copyright and other intellectual-property rights in text, images, illustrations, characters, logos, video, audio, programs, and other content belong to the Studio or their lawful owners.</li><li>Free, licensed, or third-party materials may be included. Their rights remain with their original creators or owners.</li><li>The applicable license and conditions take priority for third-party materials.</li><li>Except where permitted by law, the rights holder, or the Studio, users may not reproduce, republish, modify, redistribute, sell, or otherwise reuse the content.</li></ol></section>
    <section class="legal-section"><h2>Article 3 — Prohibition on AI Training</h2><ol><li>To the extent the Studio has authority to grant permission, content may not be used without prior express permission to develop, train, fine-tune, or build datasets for AI or other machine-learning systems.</li><li>Automated collection, copying, storage, processing, or provision to third parties for such purposes is prohibited.</li><li>Third-party content remains subject to its owners’ licenses and terms.</li><li>This article states the Studio’s permission conditions and does not restrict uses permitted by law.</li></ol></section>
    <section class="legal-section"><h2>Article 4 — Prohibited Conduct</h2><ol><li>Violating laws or public order.</li><li>Infringing copyright, trademarks, privacy, or other rights.</li><li>Disrupting operation of the website.</li><li>Unauthorized system access.</li><li>Improper acquisition, redistribution, or commercial use of content.</li><li>Impersonation.</li><li>Other conduct the Studio considers inappropriate.</li></ol></section>
    <section class="legal-section"><h2>Article 5 — Content and Services</h2><p>The Studio may provide games, news, images, videos, browser games, and other content, and may change, add, suspend, or end them as needed. Separate conditions for a game or service take priority.</p></section>
    <section class="legal-section"><h2>Article 6 — Disclaimer</h2><p>The Studio does not guarantee accuracy, completeness, usefulness, or safety. Except where liable by law, the Studio is not responsible for damage caused by use, changes, suspension, termination, or linked external sites. Nothing excludes liability for intentional misconduct or gross negligence.</p></section>
    <section class="legal-section"><h2>Article 7 — Personal Information</h2><p>Personal information is handled under the <a href="../privacy/?lang=en">Privacy Policy</a>.</p></section>
    <section class="legal-section"><h2>Article 8 — Changes</h2><p>The Studio may revise these Terms in accordance with law and will announce the content and effective date by an appropriate method.</p></section>
    <section class="legal-section"><h2>Article 9 — Governing Law and Jurisdiction</h2><p>Japanese law governs these Terms. To the extent permitted by law, the Tokyo District Court is the agreed court of first instance.</p></section>
    <section class="legal-section"><h2>Article 10 — Contact</h2><p>Contact us through <a href="https://x.com/nikunekokikaku" target="_blank" rel="noopener noreferrer">official X (@nikunekokikaku)</a>.</p></section><div class="signature"><strong>Nikuneko Studio</strong><br>Effective: October 11, 2026</div><nav class="legal-links"><a href="../privacy/?lang=en">Privacy Policy</a><a href="../?lang=en">Back to Home</a></nav>`,
    '/privacy/':`<p class="eyebrow">PRIVACY POLICY</p><h1>Privacy Policy</h1><p class="date">Effective: October 11, 2026</p><p class="intro">This Policy explains how Nikuneko Studio handles personal information on its official website and services.</p>
    <section class="legal-section"><h2>1. Information We May Collect</h2><ol><li>Name, email address, and inquiry details.</li><li>User or player names.</li><li>Scores, rankings, and play records.</li><li>IP address, browser, device, access time, and browsing history.</li><li>Information collected through cookies or similar technologies.</li><li>Other information voluntarily provided.</li></ol></section>
    <section class="legal-section"><h2>2. Purposes of Use</h2><p>We use information to operate the website and games, manage scores and rankings, answer inquiries, prevent abuse, maintain security, investigate defects, improve services, analyze usage, and comply with law. We do not use personal information beyond these purposes without consent unless permitted by law.</p></section>
    <section class="legal-section"><h2>3. Disclosure to Third Parties</h2><p>We do not provide personal data to third parties without consent except as required by law, to protect life, body, or property when consent is difficult to obtain, or where otherwise permitted by law. Contractors may process data under appropriate supervision.</p></section>
    <section class="legal-section"><h2>4. Game Data and Rankings</h2><p>Games may save player names, scores, and play records. Rankings may publish player names and scores. Do not include real names, addresses, or contact details in public player names. Retention and deletion vary by service.</p></section>
    <section class="legal-section"><h2>5. Cookies and Analytics</h2><p>We may use cookies and similar technologies for convenience, analytics, and security. Browser settings can restrict cookies, though some features may stop working. Details of external analytics services will be disclosed when appropriate.</p></section>
    <section class="legal-section"><h2>6. External Services</h2><p>Links or embedded content from Steam, itch.io, YouTube, social media, and other providers are governed by those providers’ privacy policies and may collect user information.</p></section>
    <section class="legal-section"><h2>7. Security</h2><p>We take reasonable measures appropriate to the information and our operations to prevent unauthorized access, leakage, loss, or alteration.</p></section>
    <section class="legal-section"><h2>8. Retention and Deletion</h2><p>Information is retained for the period necessary for its purpose or required by law, then deleted or anonymized where appropriate.</p></section>
    <section class="legal-section"><h2>9. Access, Correction, and Deletion</h2><p>Users may request notification of purpose, access, correction, suspension, or deletion as provided by law. We respond after necessary identity verification.</p></section>
    <section class="legal-section"><h2>10. Minors</h2><p>Minors should obtain parental or legal-guardian consent where necessary before providing personal information.</p></section>
    <section class="legal-section"><h2>11. Changes to This Policy</h2><p>We may revise this Policy due to legal or service changes and will announce revisions appropriately.</p></section>
    <section class="legal-section"><h2>12. Operator and Contact</h2><p>Operator: Nikuneko Studio</p><p>Location/operator details will be disclosed without delay when legally required.</p><p>Contact: <a href="https://x.com/nikunekokikaku" target="_blank" rel="noopener noreferrer">official X (@nikunekokikaku)</a></p></section><div class="signature"><strong>Nikuneko Studio</strong><br>Effective: October 11, 2026</div><nav class="legal-links"><a href="../terms/?lang=en">Terms of Use</a><a href="../?lang=en">Back to Home</a></nav>`
  };

  function translate(root=document){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    for(const node of nodes){if(node.parentElement?.closest('script,style,[lang="ja"]'))continue;const raw=node.nodeValue;const key=raw.trim();if(dictionary[key])node.nodeValue=raw.replace(key,dictionary[key]);}
    document.querySelectorAll('[placeholder]').forEach(el=>{if(lang==='en'&&el.placeholder==='プレイヤー名')el.placeholder='Player name';});
  }
  if(lang==='en'){
    if(englishLegal[location.pathname]&&document.querySelector('main'))document.querySelector('main').innerHTML=englishLegal[location.pathname];
    document.title=dictionary[document.title]||document.title;
    translate();
    new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes){if(node.nodeType===1)translate(node);else if(node.nodeType===3&&node.parentElement)translate(node.parentElement);}}).observe(document.body,{childList:true,subtree:true});
  }
  if (lang === 'en') {
    for (const link of document.querySelectorAll('a[href]:not([download])')) {
      const href = link.getAttribute('href').trim();
      if (!href || href.startsWith('#') || link.origin !== location.origin) continue;
      if (!/\/$|\.html?$/i.test(link.pathname)) continue;
      const destination = new URL(link.href);
      if (destination.searchParams.has('lang')) continue;
      destination.searchParams.set('lang', 'en');
      link.href = destination.href;
    }
  }
  const switcher = document.createElement('a');
  switcher.className = 'language-switch';
  switcher.textContent = lang === 'en' ? '日本語' : 'English';
  switcher.lang = lang === 'en' ? 'ja' : 'en';
  switcher.setAttribute('aria-label', lang === 'en' ? '日本語版を表示' : 'View in English');
  function updateSwitchLink() {
    const destination = new URL(location.href);
    if (lang === 'ja') destination.searchParams.set('lang', 'en');
    else destination.searchParams.delete('lang');
    switcher.href = destination.href;
  }
  updateSwitchLink();
  window.addEventListener('hashchange', updateSwitchLink);
  document.body.append(switcher);
  const style=document.createElement('style');style.textContent='.language-switch{position:fixed;z-index:9999;right:14px;bottom:14px;padding:9px 13px;border:1px solid currentColor;border-radius:999px;background:#17152def;color:#fff!important;font:700 12px/1 Arial,sans-serif;text-decoration:none;box-shadow:0 3px 12px #0005}.language-switch:focus-visible{outline:3px solid #ffe55c;outline-offset:3px}';document.head.append(style);
})();
