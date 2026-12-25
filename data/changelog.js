/* 更新紀錄：最新的放最上面。更新公告（跳出視窗）和「更新紀錄」頁都讀這一份。
   要發新公告：在最前面加一筆，id 不能和以前重複；翻譯寫在下面的 _t.add。 */
window.CD_CHANGELOG = [
  {
    id: '2026-12-25-3', date: '2026/12/25',
    greet: '聖誕快樂', // 最上面的祝賀，公告會加上聖誕裝飾；不要時刪掉這行
    intro: '分類改成四個位置：先選要寫在哪裡，再看那裡能用什麼。',
    items: [
      { label: '首頁', href: 'index.html', text: '角色介紹、聊天室、小工具、創作者介面' },
      { label: '創作者介面', href: 'creator.html', text: '新增個人簡介和貼文的 HTML 寫法' },
      { label: 'SVG', href: 'svg.html', text: '新增多行 SVG 的貼法' },
      { label: 'SVG', href: 'svg.html#cat-none', text: 'a 和 style 改列不支援，聊天室會刪掉' },
      { label: 'CSS', href: 'css-props.html', text: '載入時間減少一半左右' },
      { label: 'Tailwind', href: 'tailwind.html', text: '載入時間減少一半左右' },
      { label: '分類', href: 'css-props.html', text: '點分類會停在正確的位置' },
      { label: '更新紀錄', href: 'changelog.html', text: '每次更新都會記在這裡' }
    ]
  },
  {
    id: '2026-12-04', date: '2026/12/04',
    intro: 'CaveDuck 聊天室升級到 DOMPurify 3.4.17，新開放 8 個屬性：',
    items: [
      { label: 'SVG', href: 'svg.html', text: 'pointer-events、vector-effect、dominant-baseline、text-orientation', code: 1 },
      { label: 'MathML', href: 'mathml.html', text: 'columnalign、columnspacing', code: 1 },
      { label: 'HTML', href: 'html-tags.html?at=chat', text: 'command、commandfor', code: 1 }
    ]
  }
];
if (window._t && _t.add) _t.add({
  '更新內容': { en: 'What’s new', ko: '업데이트 내용', ja: '更新内容' },
  '更新紀錄': { en: 'Changelog', ko: '업데이트 기록', ja: '更新履歴' },
  '更新紀錄 — CaveDuck 白名單': { en: 'Changelog — CaveDuck Allowlist', ko: '업데이트 기록 — CaveDuck 허용 목록', ja: '更新履歴 — CaveDuck 許可リスト' },
  '關閉': { en: 'Close', ko: '닫기', ja: '閉じる' },
  '聖誕快樂': { en: 'Merry Christmas', ko: '메리 크리스마스', ja: 'メリークリスマス' },
  '載入時間減少一半左右': { en: 'Load time cut by about half', ko: '로딩 시간이 절반 정도로 감소', ja: '読み込み時間が約半分に' },
  '分類': { en: 'Categories', ko: '분류', ja: '分類' },
  '點分類會停在正確的位置': { en: 'Clicking a category now lands in the right place', ko: '분류를 누르면 정확한 위치로 이동', ja: '分類を押すと正しい位置で止まる' },
  '首頁': { en: 'Home', ko: '홈', ja: 'ホーム' },
  '分類改成四個位置：先選要寫在哪裡，再看那裡能用什麼。': { en: 'Now sorted by four places: pick where you’re writing, then see what works there.', ko: '분류를 네 위치로 변경: 어디에 쓸지 먼저 고르고, 거기서 쓸 수 있는 것을 확인.', ja: '分類を 4 つの場所に変更：書く場所を選ぶと、そこで使えるものが見られる。' },
  '角色介紹、聊天室、小工具、創作者介面': { en: 'Character intro, chat, widget, creator page', ko: '캐릭터 소개, 채팅, 위젯, 크리에이터 페이지', ja: 'キャラ紹介、チャット、ウィジェット、クリエイターページ' },
  '新增個人簡介和貼文的 HTML 寫法': { en: 'New: writing HTML for your profile and posts', ko: '프로필 소개와 게시글의 HTML 작성법 추가', ja: '自己紹介と投稿の HTML の書き方を追加' },
  '新增多行 SVG 的貼法': { en: 'New: how to paste multi-line SVG', ko: '여러 줄 SVG 붙여넣는 법 추가', ja: '複数行 SVG の貼り方を追加' },
  'a 和 style 改列不支援，聊天室會刪掉': { en: 'a and style are now listed as unsupported; chat removes them', ko: 'a와 style을 지원 안 됨으로 변경, 채팅에서 삭제됨', ja: 'a と style を非対応に変更。チャットでは削除される' },
  '每次更新都會記在這裡': { en: 'Every update is listed here', ko: '모든 업데이트를 여기에 기록', ja: '更新はすべてここに記録' },
  'CaveDuck 聊天室升級到 DOMPurify 3.4.17，新開放 8 個屬性：': { en: 'CaveDuck chat now uses DOMPurify 3.4.17, which allows 8 more attributes:', ko: 'CaveDuck 채팅이 DOMPurify 3.4.17로 업그레이드되어 속성 8개가 새로 허용됨:', ja: 'CaveDuck のチャットが DOMPurify 3.4.17 になり、属性が 8 つ使えるようになった：' },
  'command、commandfor': { en: 'command, commandfor', ko: 'command, commandfor', ja: 'command、commandfor' },
  'pointer-events、vector-effect、dominant-baseline、text-orientation': { en: 'pointer-events, vector-effect, dominant-baseline, text-orientation', ko: 'pointer-events, vector-effect, dominant-baseline, text-orientation', ja: 'pointer-events、vector-effect、dominant-baseline、text-orientation' },
  'columnalign、columnspacing': { en: 'columnalign, columnspacing', ko: 'columnalign, columnspacing', ja: 'columnalign、columnspacing' }
});
