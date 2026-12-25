/* 手寫資料。2026-12-25 從創作者頁的程式讀出，外觀依當天創作者頁實際量到的樣式 */
window.CD_DATA=window.CD_DATA||{};window.CD_DATA["creator"]={
 "note": "2026-12-25 從創作者頁的程式讀出，外觀依當天創作者頁實際量到的樣式",
 "groups": [
  {
   "id": "block",
   "name": "區塊",
   "accent": 1
  },
  {
   "id": "heading",
   "name": "標題",
   "accent": 6
  },
  {
   "id": "text",
   "name": "文字",
   "accent": 4
  },
  {
   "id": "list",
   "name": "清單",
   "accent": 2
  },
  {
   "id": "table",
   "name": "表格",
   "accent": 7
  },
  {
   "id": "media",
   "name": "圖片與影片",
   "accent": 5
  }
 ],
 "tags": [
  {
   "g": "block",
   "tags": [
    "div"
   ],
   "desc": "一個區塊，外觀用 style 寫，自己佔一整行",
   "ex": "<div style=\"border:1px solid #c9a45c;padding:6px;border-radius:6px\">區塊內容</div>"
  },
  {
   "g": "block",
   "tags": [
    "span"
   ],
   "desc": "一段文字的外框，和前後文字排在同一行",
   "ex": "<div>前面的字 <span style=\"color:#e08a76\">這一段</span> 後面的字</div>"
  },
  {
   "g": "block",
   "tags": [
    "p"
   ],
   "desc": "一個段落，段落之間會空一行",
   "ex": "<p>第一段文字。</p><p>第二段文字。</p>"
  },
  {
   "g": "block",
   "tags": [
    "br"
   ],
   "desc": "換行",
   "ex": "<div>第一行<br>第二行</div>"
  },
  {
   "g": "block",
   "tags": [
    "hr"
   ],
   "desc": "一條灰色的粗橫線，上下有空白",
   "ex": "<div>上方</div><hr><div>下方</div>"
  },
  {
   "g": "block",
   "tags": [
    "blockquote"
   ],
   "desc": "引用，左邊有一條灰線，文字是灰色",
   "ex": "<blockquote>引用的一段話</blockquote>"
  },
  {
   "g": "block",
   "tags": [
    "pre"
   ],
   "desc": "等寬字，有底色，空格和換行照原樣保留",
   "ex": "<pre>2026/12/25\n  Merry Christmas</pre>"
  },
  {
   "g": "heading",
   "tags": [
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6"
   ],
   "desc": "標題，h1 最大、h6 最小；h1、h2 下面有一條線",
   "ex": "<h1>h1 標題</h1><h3>h3 標題</h3><h6>h6 標題</h6>"
  },
  {
   "g": "text",
   "tags": [
    "strong",
    "b"
   ],
   "desc": "文字變粗體",
   "ex": "<div>一般 <b>粗體</b></div>"
  },
  {
   "g": "text",
   "tags": [
    "em",
    "i"
   ],
   "desc": "文字變斜體",
   "ex": "<div>一般 <i>斜體</i></div>"
  },
  {
   "g": "text",
   "tags": [
    "u"
   ],
   "desc": "文字下面畫一條底線",
   "ex": "<div>一般 <u>底線文字</u></div>"
  },
  {
   "g": "text",
   "tags": [
    "s",
    "strike"
   ],
   "desc": "文字中間畫一條線",
   "ex": "<div>原價 <s>500</s> 300</div>"
  },
  {
   "g": "text",
   "tags": [
    "code"
   ],
   "desc": "等寬字，有淺灰底色",
   "ex": "<div>推薦碼 <code>i9RHAoJ0SX</code></div>"
  },
  {
   "g": "text",
   "tags": [
    "a"
   ],
   "desc": "連結，可以連到角色頁或外部網站",
   "ex": "<a href=\"https://caveduck.io\">我的角色</a>"
  },
  {
   "g": "list",
   "tags": [
    "ul",
    "li"
   ],
   "desc": "每一項前面有圓點，有縮排",
   "ex": "<ul><li>項目一</li><li>項目二</li></ul>"
  },
  {
   "g": "list",
   "tags": [
    "ol"
   ],
   "desc": "每一項前面有 1. 2. 3.，有縮排",
   "ex": "<ol><li>項目一</li><li>項目二</li></ol>"
  },
  {
   "g": "table",
   "tags": [
    "table",
    "tr",
    "th",
    "td"
   ],
   "desc": "表格，有灰色框線；th 是粗體並置中",
   "ex": "<table><tr><th>角色</th><th>公開日</th></tr><tr><td>艾倫</td><td>12/25</td></tr></table>"
  },
  {
   "g": "table",
   "tags": [
    "thead",
    "tbody",
    "tfoot"
   ],
   "desc": "表格的表頭、內容、表尾區，本身沒有外觀",
   "ex": "<table><thead><tr><th>欄位</th></tr></thead><tbody><tr><td>內容</td></tr></tbody></table>"
  },
  {
   "g": "media",
   "tags": [
    "img"
   ],
   "desc": "放圖片，背景圖也用這個放",
   "ex": "<img src=\"圖片網址\" alt=\"說明\" style=\"width:90px\">",
   "pv": "<img src=\"@IMG\" alt=\"說明\" style=\"width:90px\">"
  },
  {
   "g": "media",
   "tags": [
    "video"
   ],
   "desc": "放影片，會用平台自己的播放器顯示；網址要用 http 或 https",
   "ex": "<video src=\"影片網址\"></video>",
   "pv": ""
  }
 ],
 "attrs": [
  {
   "name": "style",
   "desc": "外觀都寫在這裡：顏色、間距、置中、粗體、動畫、漸層",
   "ex": "<div style=\"text-align:center;font-weight:bold;background:linear-gradient(90deg,#c9a45c,#5f7fd8)\">文字</div>",
   "links": [
    [
     "CSS 屬性",
     "css-props.html"
    ],
    [
     "動畫效果",
     "animate.html"
    ]
   ]
  },
  {
   "name": "href / title",
   "desc": "寫在 a 上：連結網址、滑鼠移上去的提示。網址可以用 http、https、mailto",
   "ex": "<a href=\"https://caveduck.io\" title=\"點我前往\">我的角色</a>"
  },
  {
   "name": "src / alt",
   "desc": "寫在 img 上：圖片網址、圖片說明；video 也用 src",
   "ex": "<img src=\"圖片網址\" alt=\"說明\">"
  },
  {
   "name": "width / height",
   "desc": "寫在 img 上：圖片的寬和高，只能寫數字",
   "ex": "<img src=\"圖片網址\" alt=\"說明\" width=\"120\" height=\"160\">"
  },
  {
   "name": "start",
   "desc": "寫在 ol 上：編號從幾開始",
   "ex": "<ol start=\"5\"><li>第五項</li></ol>"
  }
 ],
 "blockedTags": [
  [
   "svg",
   "連裡面的內容一起刪"
  ],
  [
   "math",
   "連裡面的內容一起刪"
  ],
  [
   "iframe",
   "連裡面的內容一起刪"
  ],
  [
   "style",
   "連裡面的內容一起刪"
  ],
  [
   "script",
   "連裡面的內容一起刪"
  ],
  [
   "textarea",
   "連裡面的內容一起刪"
  ],
  [
   "template",
   "連裡面的內容一起刪"
  ],
  [
   "object",
   "連裡面的內容一起刪"
  ],
  [
   "embed",
   "連裡面的內容一起刪"
  ],
  [
   "button",
   "只留下文字"
  ],
  [
   "details",
   "只留下文字"
  ],
  [
   "summary",
   "只留下文字"
  ],
  [
   "section",
   "只留下文字"
  ],
  [
   "small",
   "只留下文字"
  ],
  [
   "sub",
   "只留下文字"
  ],
  [
   "sup",
   "只留下文字"
  ],
  [
   "mark",
   "只留下文字"
  ],
  [
   "dl",
   "只留下文字"
  ],
  [
   "font",
   "只留下文字"
  ],
  [
   "center",
   "只留下文字"
  ]
 ],
 "blockedAttrs": [
  [
   "class",
   "動畫、Tailwind 的 class 沒有效果，改用 style"
  ],
  [
   "id",
   ""
  ],
  [
   "target",
   ""
  ],
  [
   "data-*",
   ""
  ],
  [
   "colspan",
   "跨欄"
  ],
  [
   "rowspan",
   "跨列"
  ],
  [
   "align",
   ""
  ],
  [
   "onclick 等事件",
   ""
  ]
 ],
 "blockedCss": [
  [
   "url(...)",
   "背景圖、遮罩圖"
  ],
  [
   "image-set(...)",
   ""
  ],
  [
   "expression(...)",
   ""
  ],
  [
   "-moz-binding",
   ""
  ],
  [
   "behavior",
   ""
  ],
  [
   "\\",
   "反斜線"
  ]
 ]
};
window.CD_T=window.CD_T||{};window.CD_T["creator"]={
"區塊": {
"en": "Blocks",
"ko": "블록",
"ja": "ブロック"
},
"標題": {
"en": "Headings",
"ko": "제목",
"ja": "見出し"
},
"文字": {
"en": "Text",
"ko": "텍스트",
"ja": "テキスト"
},
"清單": {
"en": "Lists",
"ko": "목록",
"ja": "リスト"
},
"表格": {
"en": "Tables",
"ko": "표",
"ja": "表"
},
"圖片與影片": {
"en": "Images and video",
"ko": "이미지와 동영상",
"ja": "画像と動画"
},
"一個區塊，外觀用 style 寫，自己佔一整行": {
"en": "A block on its own line; style it with style",
"ko": "한 줄을 차지하는 블록, 모양은 style로 작성",
"ja": "1 行を占めるブロック。見た目は style で書く"
},
"<div style=\"border:1px solid #c9a45c;padding:6px;border-radius:6px\">區塊內容</div>": {
"en": "<div style=\"border:1px solid #c9a45c;padding:6px;border-radius:6px\">Block content</div>",
"ko": "<div style=\"border:1px solid #c9a45c;padding:6px;border-radius:6px\">블록 내용</div>",
"ja": "<div style=\"border:1px solid #c9a45c;padding:6px;border-radius:6px\">ブロックの中身</div>"
},
"一段文字的外框，和前後文字排在同一行": {
"en": "Wraps part of a line",
"ko": "같은 줄 안의 일부를 감쌈",
"ja": "行の一部を囲む"
},
"<div>前面的字 <span style=\"color:#e08a76\">這一段</span> 後面的字</div>": {
"en": "<div>Before <span style=\"color:#e08a76\">this part</span> after</div>",
"ko": "<div>앞 글자 <span style=\"color:#e08a76\">이 부분</span> 뒤 글자</div>",
"ja": "<div>前の文字 <span style=\"color:#e08a76\">この部分</span> 後の文字</div>"
},
"一個段落，段落之間會空一行": {
"en": "A paragraph, with a gap after it",
"ko": "문단, 문단 사이에 간격이 생김",
"ja": "段落。段落の間に余白が入る"
},
"<p>第一段文字。</p><p>第二段文字。</p>": {
"en": "<p>First paragraph.</p><p>Second paragraph.</p>",
"ko": "<p>첫 번째 문단.</p><p>두 번째 문단.</p>",
"ja": "<p>1 つ目の段落。</p><p>2 つ目の段落。</p>"
},
"換行": {
"en": "Line break",
"ko": "줄바꿈",
"ja": "改行"
},
"<div>第一行<br>第二行</div>": {
"en": "<div>Line one<br>Line two</div>",
"ko": "<div>첫째 줄<br>둘째 줄</div>",
"ja": "<div>1 行目<br>2 行目</div>"
},
"一條灰色的粗橫線，上下有空白": {
"en": "A thick grey line with space above and below",
"ko": "위아래 여백이 있는 굵은 회색 선",
"ja": "上下に余白のある太めの灰色の線"
},
"<div>上方</div><hr><div>下方</div>": {
"en": "<div>Above</div><hr><div>Below</div>",
"ko": "<div>위</div><hr><div>아래</div>",
"ja": "<div>上</div><hr><div>下</div>"
},
"引用，左邊有一條灰線，文字是灰色": {
"en": "A quote with a grey bar and grey text",
"ko": "인용, 왼쪽에 회색 선, 글자는 회색",
"ja": "引用。左に灰色の線、文字も灰色"
},
"<blockquote>引用的一段話</blockquote>": {
"en": "<blockquote>A quoted line</blockquote>",
"ko": "<blockquote>인용한 문장</blockquote>",
"ja": "<blockquote>引用した一文</blockquote>"
},
"等寬字，有底色，空格和換行照原樣保留": {
"en": "Monospace on a filled box; keeps spaces and line breaks",
"ko": "고정폭 글자, 배경색 있음, 공백과 줄바꿈 유지",
"ja": "等幅文字で背景色つき。空白と改行をそのまま表示"
},
"標題，h1 最大、h6 最小；h1、h2 下面有一條線": {
"en": "Headings, h1 largest to h6 smallest; h1 and h2 have a line below",
"ko": "제목, h1이 가장 크고 h6이 가장 작음; h1, h2는 아래에 선이 있음",
"ja": "見出し。h1 が最大、h6 が最小。h1 と h2 は下に線が付く"
},
"<h1>h1 標題</h1><h3>h3 標題</h3><h6>h6 標題</h6>": {
"en": "<h1>h1 heading</h1><h3>h3 heading</h3><h6>h6 heading</h6>",
"ko": "<h1>h1 제목</h1><h3>h3 제목</h3><h6>h6 제목</h6>",
"ja": "<h1>h1 見出し</h1><h3>h3 見出し</h3><h6>h6 見出し</h6>"
},
"文字變粗體": {
"en": "Bold text",
"ko": "굵은 글씨",
"ja": "太字"
},
"<div>一般 <b>粗體</b></div>": {
"en": "<div>Normal <b>bold</b></div>",
"ko": "<div>일반 <b>굵게</b></div>",
"ja": "<div>通常 <b>太字</b></div>"
},
"文字變斜體": {
"en": "Italic text",
"ko": "기울임",
"ja": "斜体"
},
"<div>一般 <i>斜體</i></div>": {
"en": "<div>Normal <i>italic</i></div>",
"ko": "<div>일반 <i>기울임</i></div>",
"ja": "<div>通常 <i>斜体</i></div>"
},
"文字下面畫一條底線": {
"en": "Underline",
"ko": "밑줄",
"ja": "下線"
},
"<div>一般 <u>底線文字</u></div>": {
"en": "<div>Normal <u>underlined</u></div>",
"ko": "<div>일반 <u>밑줄 글자</u></div>",
"ja": "<div>通常 <u>下線の文字</u></div>"
},
"文字中間畫一條線": {
"en": "Strikethrough",
"ko": "취소선",
"ja": "取り消し線"
},
"<div>原價 <s>500</s> 300</div>": {
"en": "<div>Was <s>500</s> 300</div>",
"ko": "<div>정가 <s>500</s> 300</div>",
"ja": "<div>定価 <s>500</s> 300</div>"
},
"等寬字，有淺灰底色": {
"en": "Monospace with a light grey background",
"ko": "연한 회색 배경의 고정폭 글자",
"ja": "薄い灰色の背景つきの等幅文字"
},
"<div>推薦碼 <code>i9RHAoJ0SX</code></div>": {
"en": "<div>Referral code <code>i9RHAoJ0SX</code></div>",
"ko": "<div>추천 코드 <code>i9RHAoJ0SX</code></div>",
"ja": "<div>紹介コード <code>i9RHAoJ0SX</code></div>"
},
"連結，可以連到角色頁或外部網站": {
"en": "A link to a character page or another site",
"ko": "캐릭터 페이지나 외부 사이트로 가는 링크",
"ja": "キャラページや外部サイトへのリンク"
},
"<a href=\"https://caveduck.io\">我的角色</a>": {
"en": "<a href=\"https://caveduck.io\">My character</a>",
"ko": "<a href=\"https://caveduck.io\">내 캐릭터</a>",
"ja": "<a href=\"https://caveduck.io\">私のキャラ</a>"
},
"每一項前面有圓點，有縮排": {
"en": "Bulleted list, indented",
"ko": "앞에 점이 붙는 목록, 들여쓰기 있음",
"ja": "先頭に点が付くリスト。字下げあり"
},
"<ul><li>項目一</li><li>項目二</li></ul>": {
"en": "<ul><li>Item one</li><li>Item two</li></ul>",
"ko": "<ul><li>항목 1</li><li>항목 2</li></ul>",
"ja": "<ul><li>項目 1</li><li>項目 2</li></ul>"
},
"每一項前面有 1. 2. 3.，有縮排": {
"en": "Numbered list, indented",
"ko": "번호가 붙는 목록, 들여쓰기 있음",
"ja": "番号が付くリスト。字下げあり"
},
"<ol><li>項目一</li><li>項目二</li></ol>": {
"en": "<ol><li>Item one</li><li>Item two</li></ol>",
"ko": "<ol><li>항목 1</li><li>항목 2</li></ol>",
"ja": "<ol><li>項目 1</li><li>項目 2</li></ol>"
},
"表格，有灰色框線；th 是粗體並置中": {
"en": "A table with grey borders; th is bold and centered",
"ko": "회색 테두리 표; th는 굵게 가운데 정렬",
"ja": "灰色の枠線つきの表。th は太字で中央揃え"
},
"<table><tr><th>角色</th><th>公開日</th></tr><tr><td>艾倫</td><td>12/25</td></tr></table>": {
"en": "<table><tr><th>Character</th><th>Released</th></tr><tr><td>Allen</td><td>12/25</td></tr></table>",
"ko": "<table><tr><th>캐릭터</th><th>공개일</th></tr><tr><td>앨런</td><td>12/25</td></tr></table>",
"ja": "<table><tr><th>キャラ</th><th>公開日</th></tr><tr><td>アレン</td><td>12/25</td></tr></table>"
},
"表格的表頭、內容、表尾區，本身沒有外觀": {
"en": "Header, body and footer parts of a table; no look of their own",
"ko": "표의 머리, 본문, 꼬리 부분, 자체 모양은 없음",
"ja": "表のヘッダー・本文・フッター。見た目は変わらない"
},
"<table><thead><tr><th>欄位</th></tr></thead><tbody><tr><td>內容</td></tr></tbody></table>": {
"en": "<table><thead><tr><th>Column</th></tr></thead><tbody><tr><td>Content</td></tr></tbody></table>",
"ko": "<table><thead><tr><th>항목</th></tr></thead><tbody><tr><td>내용</td></tr></tbody></table>",
"ja": "<table><thead><tr><th>項目</th></tr></thead><tbody><tr><td>内容</td></tr></tbody></table>"
},
"放圖片，背景圖也用這個放": {
"en": "Shows an image; use it for background images too",
"ko": "이미지 표시, 배경 이미지도 이걸로",
"ja": "画像を表示。背景画像もこれで置く"
},
"<img src=\"圖片網址\" alt=\"說明\" style=\"width:90px\">": {
"en": "<img src=\"image URL\" alt=\"description\" style=\"width:90px\">",
"ko": "<img src=\"이미지 주소\" alt=\"설명\" style=\"width:90px\">",
"ja": "<img src=\"画像の URL\" alt=\"説明\" style=\"width:90px\">"
},
"放影片，會用平台自己的播放器顯示；網址要用 http 或 https": {
"en": "Shows a video in the platform’s own player; the URL must be http or https",
"ko": "동영상을 플랫폼 플레이어로 표시; 주소는 http 또는 https",
"ja": "動画をプラットフォームのプレーヤーで表示。URL は http か https"
},
"<video src=\"影片網址\"></video>": {
"en": "<video src=\"video URL\"></video>",
"ko": "<video src=\"동영상 주소\"></video>",
"ja": "<video src=\"動画の URL\"></video>"
},
"外觀都寫在這裡：顏色、間距、置中、粗體、動畫、漸層": {
"en": "All styling goes here: colors, spacing, centering, bold, animation, gradients",
"ko": "모양은 모두 여기에: 색, 간격, 가운데 정렬, 굵게, 애니메이션, 그라데이션",
"ja": "見た目はすべてここに：色、余白、中央揃え、太字、アニメーション、グラデーション"
},
"<div style=\"text-align:center;font-weight:bold;background:linear-gradient(90deg,#c9a45c,#5f7fd8)\">文字</div>": {
"en": "<div style=\"text-align:center;font-weight:bold;background:linear-gradient(90deg,#c9a45c,#5f7fd8)\">Text</div>",
"ko": "<div style=\"text-align:center;font-weight:bold;background:linear-gradient(90deg,#c9a45c,#5f7fd8)\">텍스트</div>",
"ja": "<div style=\"text-align:center;font-weight:bold;background:linear-gradient(90deg,#c9a45c,#5f7fd8)\">テキスト</div>"
},
"CSS 屬性": {
"en": "CSS properties",
"ko": "CSS 속성",
"ja": "CSS プロパティ"
},
"動畫效果": {
"en": "Animations",
"ko": "애니메이션",
"ja": "アニメーション"
},
"寫在 a 上：連結網址、滑鼠移上去的提示。網址可以用 http、https、mailto": {
"en": "On a: the link and its hover tip. http, https and mailto work",
"ko": "a에 작성: 링크 주소, 마우스를 올렸을 때의 설명. http, https, mailto 사용 가능",
"ja": "a に書く：リンク先とマウスを乗せたときの説明。http、https、mailto が使える"
},
"<a href=\"https://caveduck.io\" title=\"點我前往\">我的角色</a>": {
"en": "<a href=\"https://caveduck.io\" title=\"Go\">My character</a>",
"ko": "<a href=\"https://caveduck.io\" title=\"바로가기\">내 캐릭터</a>",
"ja": "<a href=\"https://caveduck.io\" title=\"開く\">私のキャラ</a>"
},
"寫在 img 上：圖片網址、圖片說明；video 也用 src": {
"en": "On img: the image URL and its description; video uses src too",
"ko": "img에 작성: 이미지 주소와 설명; video도 src 사용",
"ja": "img に書く：画像の URL と説明。video も src を使う"
},
"<img src=\"圖片網址\" alt=\"說明\">": {
"en": "<img src=\"image URL\" alt=\"description\">",
"ko": "<img src=\"이미지 주소\" alt=\"설명\">",
"ja": "<img src=\"画像の URL\" alt=\"説明\">"
},
"寫在 img 上：圖片的寬和高，只能寫數字": {
"en": "On img: width and height, numbers only",
"ko": "img에 작성: 너비와 높이, 숫자만 가능",
"ja": "img に書く：幅と高さ。数字だけ"
},
"<img src=\"圖片網址\" alt=\"說明\" width=\"120\" height=\"160\">": {
"en": "<img src=\"image URL\" alt=\"description\" width=\"120\" height=\"160\">",
"ko": "<img src=\"이미지 주소\" alt=\"설명\" width=\"120\" height=\"160\">",
"ja": "<img src=\"画像の URL\" alt=\"説明\" width=\"120\" height=\"160\">"
},
"寫在 ol 上：編號從幾開始": {
"en": "On ol: the number to start from",
"ko": "ol에 작성: 시작 번호",
"ja": "ol に書く：開始番号"
},
"<ol start=\"5\"><li>第五項</li></ol>": {
"en": "<ol start=\"5\"><li>Fifth item</li></ol>",
"ko": "<ol start=\"5\"><li>다섯 번째</li></ol>",
"ja": "<ol start=\"5\"><li>5 番目</li></ol>"
},
"連裡面的內容一起刪": {
"en": "its content goes too",
"ko": "안의 내용도 함께 삭제",
"ja": "中身ごと削除"
},
"只留下文字": {
"en": "only the text stays",
"ko": "글자만 남음",
"ja": "文字だけ残る"
},
"動畫、Tailwind 的 class 沒有效果，改用 style": {
"en": "animation and Tailwind classes do nothing; use style",
"ko": "애니메이션, Tailwind class는 효과 없음, style 사용",
"ja": "アニメーションや Tailwind の class は効かない。style を使う"
},
"跨欄": {
"en": "column span",
"ko": "열 병합",
"ja": "列の結合"
},
"跨列": {
"en": "row span",
"ko": "행 병합",
"ja": "行の結合"
},
"onclick 等事件": {
"en": "onclick and other events",
"ko": "onclick 등 이벤트",
"ja": "onclick などのイベント"
},
"背景圖、遮罩圖": {
"en": "background and mask images",
"ko": "배경, 마스크 이미지",
"ja": "背景画像・マスク画像"
},
"反斜線": {
"en": "backslash",
"ko": "역슬래시",
"ja": "バックスラッシュ"
}
};
