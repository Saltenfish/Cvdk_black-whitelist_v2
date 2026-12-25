/* 手寫資料。2026-12-25 從創作者頁的程式讀出，外觀依當天創作者頁實際量到的樣式 */
window.CD_DATA=window.CD_DATA||{};window.CD_DATA["creator-media"]={
 "note": "2026-12-25 從創作者頁的程式讀出，外觀依當天創作者頁實際量到的樣式",
 "groups": [
  {
   "id": "img",
   "name": "圖片",
   "accent": 5
  },
  {
   "id": "layer",
   "name": "疊在圖片上",
   "accent": 1
  },
  {
   "id": "video",
   "name": "影片",
   "accent": 2
  }
 ],
 "tags": [
  {
   "g": "img",
   "tags": [],
   "name": "固定大小",
   "desc": "放進固定比例的框，多的部分裁掉",
   "ex": "<img src=\"圖片網址\" alt=\"說明\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">",
   "pv": "<img src=\"@IMG\" alt=\"說明\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">"
  },
  {
   "g": "img",
   "tags": [],
   "name": "圓形頭像",
   "desc": "裁成圓形，加外框",
   "ex": "<img src=\"圖片網址\" alt=\"說明\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">",
   "pv": "<img src=\"@IMG\" alt=\"說明\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">"
  },
  {
   "g": "img",
   "tags": [],
   "name": "點圖片開連結",
   "desc": "用 a 把圖片包起來",
   "ex": "<a href=\"https://caveduck.io\"><img src=\"圖片網址\" alt=\"說明\" style=\"width:90px\"></a>",
   "pv": "<a href=\"https://caveduck.io\"><img src=\"@IMG\" alt=\"說明\" style=\"width:90px\"></a>"
  },
  {
   "g": "img",
   "tags": [],
   "name": "底部淡出",
   "desc": "用漸層遮罩讓圖片下緣慢慢消失",
   "ex": "<img src=\"圖片網址\" alt=\"說明\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">",
   "pv": "<img src=\"@IMG\" alt=\"說明\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">"
  },
  {
   "g": "img",
   "tags": [],
   "name": "左右滑動",
   "desc": "圖片排成一排，超出的部分左右滑",
   "ex": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"></div>",
   "pv": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"></div>"
  },
  {
   "g": "layer",
   "tags": [],
   "name": "當背景圖",
   "desc": "圖片鋪滿外框，文字疊在上面",
   "ex": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"圖片網址\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">文字</div>\n</div>",
   "pv": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"@IMG\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">文字</div>\n</div>"
  },
  {
   "g": "layer",
   "tags": [],
   "name": "圖片下方標題",
   "desc": "標題貼在圖片底部，加深色漸層",
   "ex": "<div style=\"position:relative;width:110px\">\n<img src=\"圖片網址\" alt=\"說明\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">標題</div>\n</div>",
   "pv": "<div style=\"position:relative;width:110px\">\n<img src=\"@IMG\" alt=\"說明\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">標題</div>\n</div>"
  },
  {
   "g": "video",
   "tags": [
    "video"
   ],
   "name": "放影片",
   "desc": "會用平台自己的播放器顯示，只要寫 src；網址要用 http 或 https",
   "ex": "<video src=\"影片網址\"></video>",
   "pv": ""
  }
 ]
};
window.CD_T=window.CD_T||{};window.CD_T["creator-media"]={
"圖片": {
"en": "Images",
"ko": "이미지",
"ja": "画像"
},
"疊在圖片上": {
"en": "Layered over an image",
"ko": "이미지 위에 겹치기",
"ja": "画像に重ねる"
},
"影片": {
"en": "Video",
"ko": "동영상",
"ja": "動画"
},
"固定大小": {
"en": "Fixed size",
"ko": "크기 고정",
"ja": "サイズ固定"
},
"放進固定比例的框，多的部分裁掉": {
"en": "Fits a fixed ratio and crops the rest",
"ko": "정한 비율에 맞추고 나머지는 잘라냄",
"ja": "決めた比率に収めて、はみ出しは切り取る"
},
"<img src=\"圖片網址\" alt=\"說明\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">": {
"en": "<img src=\"image URL\" alt=\"description\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">",
"ko": "<img src=\"이미지 주소\" alt=\"설명\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">",
"ja": "<img src=\"画像の URL\" alt=\"説明\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">"
},
"<img src=\"@IMG\" alt=\"說明\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">": {
"en": "<img src=\"@IMG\" alt=\"description\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">",
"ko": "<img src=\"@IMG\" alt=\"설명\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">",
"ja": "<img src=\"@IMG\" alt=\"説明\" style=\"width:90px;aspect-ratio:4/5;object-fit:cover\">"
},
"圓形頭像": {
"en": "Round avatar",
"ko": "원형 프로필",
"ja": "丸いアイコン"
},
"裁成圓形，加外框": {
"en": "Cropped to a circle with a border",
"ko": "원형으로 자르고 테두리 추가",
"ja": "円形に切り取って枠を付ける"
},
"<img src=\"圖片網址\" alt=\"說明\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">": {
"en": "<img src=\"image URL\" alt=\"description\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">",
"ko": "<img src=\"이미지 주소\" alt=\"설명\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">",
"ja": "<img src=\"画像の URL\" alt=\"説明\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">"
},
"<img src=\"@IMG\" alt=\"說明\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">": {
"en": "<img src=\"@IMG\" alt=\"description\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">",
"ko": "<img src=\"@IMG\" alt=\"설명\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">",
"ja": "<img src=\"@IMG\" alt=\"説明\" style=\"width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #c9a45c\">"
},
"點圖片開連結": {
"en": "Image as a link",
"ko": "이미지 링크",
"ja": "画像をリンクに"
},
"用 a 把圖片包起來": {
"en": "Wrap the image in a",
"ko": "a로 이미지를 감쌈",
"ja": "a で画像を囲む"
},
"<a href=\"https://caveduck.io\"><img src=\"圖片網址\" alt=\"說明\" style=\"width:90px\"></a>": {
"en": "<a href=\"https://caveduck.io\"><img src=\"image URL\" alt=\"description\" style=\"width:90px\"></a>",
"ko": "<a href=\"https://caveduck.io\"><img src=\"이미지 주소\" alt=\"설명\" style=\"width:90px\"></a>",
"ja": "<a href=\"https://caveduck.io\"><img src=\"画像の URL\" alt=\"説明\" style=\"width:90px\"></a>"
},
"<a href=\"https://caveduck.io\"><img src=\"@IMG\" alt=\"說明\" style=\"width:90px\"></a>": {
"en": "<a href=\"https://caveduck.io\"><img src=\"@IMG\" alt=\"description\" style=\"width:90px\"></a>",
"ko": "<a href=\"https://caveduck.io\"><img src=\"@IMG\" alt=\"설명\" style=\"width:90px\"></a>",
"ja": "<a href=\"https://caveduck.io\"><img src=\"@IMG\" alt=\"説明\" style=\"width:90px\"></a>"
},
"底部淡出": {
"en": "Fade out at the bottom",
"ko": "아래쪽 페이드",
"ja": "下をぼかして消す"
},
"用漸層遮罩讓圖片下緣慢慢消失": {
"en": "A gradient mask fades the lower edge",
"ko": "그라데이션 마스크로 아래쪽을 흐리게",
"ja": "グラデーションのマスクで下端を消す"
},
"<img src=\"圖片網址\" alt=\"說明\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">": {
"en": "<img src=\"image URL\" alt=\"description\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">",
"ko": "<img src=\"이미지 주소\" alt=\"설명\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">",
"ja": "<img src=\"画像の URL\" alt=\"説明\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">"
},
"<img src=\"@IMG\" alt=\"說明\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">": {
"en": "<img src=\"@IMG\" alt=\"description\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">",
"ko": "<img src=\"@IMG\" alt=\"설명\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">",
"ja": "<img src=\"@IMG\" alt=\"説明\" style=\"width:90px;mask-image:linear-gradient(#000 50%,transparent)\">"
},
"左右滑動": {
"en": "Swipe sideways",
"ko": "좌우로 넘기기",
"ja": "横にスライド"
},
"圖片排成一排，超出的部分左右滑": {
"en": "Images in one row; swipe to see more",
"ko": "이미지를 한 줄로, 넘치면 좌우로 스크롤",
"ja": "画像を 1 列に並べ、はみ出した分は横スクロール"
},
"<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"圖片網址\" alt=\"說明\" style=\"flex:none;width:80px\"></div>": {
"en": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"image URL\" alt=\"description\" style=\"flex:none;width:80px\"><img src=\"image URL\" alt=\"description\" style=\"flex:none;width:80px\"><img src=\"image URL\" alt=\"description\" style=\"flex:none;width:80px\"><img src=\"image URL\" alt=\"description\" style=\"flex:none;width:80px\"></div>",
"ko": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"이미지 주소\" alt=\"설명\" style=\"flex:none;width:80px\"><img src=\"이미지 주소\" alt=\"설명\" style=\"flex:none;width:80px\"><img src=\"이미지 주소\" alt=\"설명\" style=\"flex:none;width:80px\"><img src=\"이미지 주소\" alt=\"설명\" style=\"flex:none;width:80px\"></div>",
"ja": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"画像の URL\" alt=\"説明\" style=\"flex:none;width:80px\"><img src=\"画像の URL\" alt=\"説明\" style=\"flex:none;width:80px\"><img src=\"画像の URL\" alt=\"説明\" style=\"flex:none;width:80px\"><img src=\"画像の URL\" alt=\"説明\" style=\"flex:none;width:80px\"></div>"
},
"<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"說明\" style=\"flex:none;width:80px\"></div>": {
"en": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"@IMG\" alt=\"description\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"description\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"description\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"description\" style=\"flex:none;width:80px\"></div>",
"ko": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"@IMG\" alt=\"설명\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"설명\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"설명\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"설명\" style=\"flex:none;width:80px\"></div>",
"ja": "<div style=\"display:flex;gap:8px;overflow-x:auto\"><img src=\"@IMG\" alt=\"説明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"説明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"説明\" style=\"flex:none;width:80px\"><img src=\"@IMG\" alt=\"説明\" style=\"flex:none;width:80px\"></div>"
},
"當背景圖": {
"en": "As a background",
"ko": "배경 이미지로",
"ja": "背景画像として"
},
"圖片鋪滿外框，文字疊在上面": {
"en": "The image fills the box with text on top",
"ko": "이미지가 틀을 채우고 글자가 위에 옴",
"ja": "画像を枠いっぱいに敷き、上に文字を重ねる"
},
"<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"圖片網址\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">文字</div>\n</div>": {
"en": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"image URL\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">Text</div>\n</div>",
"ko": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"이미지 주소\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">텍스트</div>\n</div>",
"ja": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"画像の URL\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">テキスト</div>\n</div>"
},
"<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"@IMG\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">文字</div>\n</div>": {
"en": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"@IMG\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">Text</div>\n</div>",
"ko": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"@IMG\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">텍스트</div>\n</div>",
"ja": "<div style=\"position:relative;height:90px;overflow:hidden\">\n<img src=\"@IMG\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover\">\n<div style=\"position:relative;padding:12px;color:#fff;text-shadow:0 1px 4px #000\">テキスト</div>\n</div>"
},
"圖片下方標題": {
"en": "Caption over the image",
"ko": "이미지 아래쪽 제목",
"ja": "画像の下に見出し"
},
"標題貼在圖片底部，加深色漸層": {
"en": "A title at the bottom over a dark gradient",
"ko": "제목을 이미지 아래에 두고 어두운 그라데이션 추가",
"ja": "見出しを画像の下に置き、暗いグラデーションを敷く"
},
"<div style=\"position:relative;width:110px\">\n<img src=\"圖片網址\" alt=\"說明\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">標題</div>\n</div>": {
"en": "<div style=\"position:relative;width:110px\">\n<img src=\"image URL\" alt=\"description\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">Title</div>\n</div>",
"ko": "<div style=\"position:relative;width:110px\">\n<img src=\"이미지 주소\" alt=\"설명\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">제목</div>\n</div>",
"ja": "<div style=\"position:relative;width:110px\">\n<img src=\"画像の URL\" alt=\"説明\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">見出し</div>\n</div>"
},
"<div style=\"position:relative;width:110px\">\n<img src=\"@IMG\" alt=\"說明\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">標題</div>\n</div>": {
"en": "<div style=\"position:relative;width:110px\">\n<img src=\"@IMG\" alt=\"description\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">Title</div>\n</div>",
"ko": "<div style=\"position:relative;width:110px\">\n<img src=\"@IMG\" alt=\"설명\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">제목</div>\n</div>",
"ja": "<div style=\"position:relative;width:110px\">\n<img src=\"@IMG\" alt=\"説明\" style=\"display:block;width:100%\">\n<div style=\"position:absolute;inset:auto 0 0;padding:14px 8px 6px;color:#fff;background:linear-gradient(transparent,#000c)\">見出し</div>\n</div>"
},
"放影片": {
"en": "Add a video",
"ko": "동영상 넣기",
"ja": "動画を置く"
},
"會用平台自己的播放器顯示，只要寫 src；網址要用 http 或 https": {
"en": "Shown in the platform’s own player; only src is needed, as http or https",
"ko": "플랫폼 플레이어로 표시, src만 작성; 주소는 http 또는 https",
"ja": "プラットフォームのプレーヤーで表示。src だけ書く。URL は http か https"
},
"<video src=\"影片網址\"></video>": {
"en": "<video src=\"video URL\"></video>",
"ko": "<video src=\"동영상 주소\"></video>",
"ja": "<video src=\"動画の URL\"></video>"
}
};
