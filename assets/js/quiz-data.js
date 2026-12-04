const QUIZ_QUESTIONS = [
  {
    number: 1,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan mengubah bentuk kata kerja yang terdapat dalam tanda ( ) ke bentuk yang tepat!",
    promptHtml:
      '<p>山田<span>：もうあの映画を</span><ruby><span>観</span><rp>(</rp><rt>み</rt><rp>)</rp></ruby><span>ましたか？</span></p>' +
      '<p>田中<span>：いいえ。今度の土曜日に＿＿＿＿＿と思います。<strong>（<ruby><span>観</span><rp>(</rp><rt>み</rt><rp>)</rp></ruby>に行く）</strong></span></p>',
    answer: "観に行こう",
    correctHtml: "<p>今度の土曜日に<strong>観に行こう</strong>と思います。</p>",
    explanationHtml: ""
  },
  {
    number: 2,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan mengubah bentuk kata kerja yang terdapat dalam tanda ( ) ke bentuk yang tepat!",
    promptHtml:
      '<p>山田：人気の映画だったのに<ruby><span>観</span><rp>(</rp><rt>み</rt><rp>)</rp></ruby>ていなかったの？</p>' +
      '<p>田中：うん、あとでビデオを借りて＿＿＿＿と思っていたから・・・。<strong>（<ruby><span>観</span><rp>(</rp><rt>み</rt><rp>)</rp></ruby>ます）</strong></p>',
    answer: "観よう",
    correctHtml: "<p>あとでビデオを借りて<strong>観よう</strong>と思っていたから・・・。</p>",
    explanationHtml: ""
  },
  {
    number: 3,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      "<p>ああ、おいしかった。このレストランにはまた来ようと<strong>（思います／思っています）</strong>。</p>",
    answer: "思います",
    correctHtml:
      "<p>ああ、おいしかった。このレストランにはまた来ようと<strong>思います</strong>。</p>",
    explanationHtml:
      "<p>Pada kalimat di atas, menunjukkan bahwa pembicara memutuskan melakukan sesuatu, lalu mengungkapkannya.</p>"
  },
  {
    number: 4,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      "<p>タバコをやめようとずっと<strong>（思います／思っています）</strong>が、なかなかやめられません。</p>",
    answer: "思っています",
    correctHtml:
      "<p>タバコをやめようとずっと<strong>思っています</strong>が、なかなかやめられません。</p>",
    explanationHtml:
      "<p>Pola kalimat di atas menunjukkan bahwa pembicara sudah sejak lama bermaksud melakukan sesuatu.</p>"
  },
  {
    number: 5,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      '<p>彼は<span><ruby><span>喫</span><rp>(</rp><rt>きっ</rt><rp>)</rp></ruby>' +
      '<span><ruby><span>茶</span><rp>(</rp><rt>さ</rt><rp>)</rp></ruby>' +
      '<span><ruby><span>店</span><rp>(</rp><rt>てん</rt><rp>)</rp></ruby></span></span></span>を作ろうと<strong>（思います／思っています）</strong>。</p>',
    answer: "思っています",
    correctHtml:
      '<p>彼は<span><ruby><span>喫</span><rp>(</rp><rt>きっ</rt><rp>)</rp></ruby>' +
      '<span><ruby><span>茶</span><rp>(</rp><rt>さ</rt><rp>)</rp></ruby>' +
      '<span><ruby><span>店</span><rp>(</rp><rt>てん</rt><rp>)</rp></ruby></span></span></span>を作ろうと<strong>思っています</strong>。</p>',
    explanationHtml:
      "<p>Pola 意向形＋と思っています bisa digunakan untuk menyatakan maksud dari orang ke tiga, sedangkan 意向形＋と思います hanya bisa menyatakan maksud pembicara.</p>"
  },
  {
    number: 6,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan mengubah bentuk kata kerja yang terdapat dalam tanda ( ) ke bentuk yang tepat!",
    promptHtml:
      '<p>今晩、友だちの部屋に＿＿＿＿＿つもりです。<strong>（<ruby>泊<rp>(</rp><rt>と</rt><rp>)</rp></ruby>まります）</strong></p>',
    answer: "泊まる",
    correctHtml:
      '<p>今晩、友だちの部屋に<strong><ruby>泊<rp>(</rp><rt>と</rt><rp>)</rp></ruby>まる</strong>つもりです。</p>',
    explanationHtml: ""
  },
  {
    number: 7,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan mengubah bentuk kata kerja yang terdapat dalam tanda ( ) ke bentuk yang tepat!",
    promptHtml:
      '<p><ruby>世<rp>(</rp><rt>せ</rt><rp>)</rp></ruby><ruby>話<rp>(</rp><rt>わ</rt><rp>)</rp></ruby>が大変なので、ペットは＿＿＿＿つもりです。<strong>（<ruby>飼<rp>(</rp><rt>か</rt><rp>)</rp></ruby>いません）</strong></p>',
    answer: "飼わない",
    correctHtml:
      '<p><ruby>世<rp>(</rp><rt>せ</rt><rp>)</rp></ruby><ruby>話<rp>(</rp><rt>わ</rt><rp>)</rp></ruby>が大変なので、ペットは<strong><ruby>飼<rp>(</rp><rt>か</rt><rp>)</rp></ruby>わない</strong>つもりです。</p>',
    explanationHtml: ""
  },
  {
    number: 8,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      '<p>ミラ：あなたは最初から、彼を<ruby>危<rp>(</rp><rt>あぶ</rt><rp>)</rp></ruby>ない目にあわせようと考えていたにちがいない</p>' +
      "<p>キム：ちがう、私はそんなことを<strong>（しないつもりです／するつもりはありません）</strong>。</p>",
    answer: "するつもりはありません",
    correctHtml:
      "<p>キム：ちがう、私はそんなことを<strong>するつもりはありません</strong>。</p>",
    explanationHtml:
      "<p>Pola するつもりはありません lebih kuat daripada pola ないつもりです, jadi ketika ingin menyangkal suatu tuduhan pola yang digunakan adalah pola するつもりはありません.</p>"
  },
  {
    number: 9,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      '<p>明日は朝9時の<ruby>飛<rp>(</rp><rt>ひ</rt><rp>)</rp></ruby><ruby>行<rp>(</rp><rt>こう</rt><rp>)</rp></ruby><ruby>機<rp>(</rp><rt>き</rt><rp>)</rp></ruby>に<strong>（乗る／乗るの／乗ります）</strong>予定です。</p>',
    answer: "乗る",
    correctHtml:
      '<p>明日は朝9時の<ruby>飛<rp>(</rp><rt>ひ</rt><rp>)</rp></ruby><ruby>行<rp>(</rp><rt>こう</rt><rp>)</rp></ruby><ruby>機<rp>(</rp><rt>き</rt><rp>)</rp></ruby>に<strong>乗る</strong>予定です。</p>',
    explanationHtml: ""
  },
  {
    number: 10,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      '<p>午後3時から、<ruby>取<rp>(</rp><rt>とり</rt><rp>)</rp></ruby><ruby>引<rp>(</rp><rt>ひき</rt><rp>)</rp></ruby><ruby>先<rp>(</rp><rt>さき</rt><rp>)</rp></ruby>と<strong>（ミーティング／ミーティングの／ミーティングをします）</strong>予定です。</p>',
    answer: "ミーティングの",
    correctHtml:
      '<p>午後3時から、<ruby>取<rp>(</rp><rt>とり</rt><rp>)</rp></ruby><ruby>引<rp>(</rp><rt>ひき</rt><rp>)</rp></ruby><ruby>先<rp>(</rp><rt>さき</rt><rp>)</rp></ruby>と<strong>ミーティングの</strong>予定です。</p>',
    explanationHtml: ""
  },
  {
    number: 11,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      "<p>今日は私がご飯を<strong>（作ろうと思っています／作るつもりだと思います）</strong>。</p>",
    answer: "作ろうと思っています",
    correctHtml:
      "<p>今日は私がご飯を<strong>作ろうと思っています</strong>。</p>",
    explanationHtml:
      "<p>Pola つもりだと思います biasa digunakan ketika menyatakan maksud/niat dari orang ke tiga.</p>"
  },
  {
    number: 12,
    instruction:
      "Lengkapilah kalimat rumpang di bawah ini, dengan memilih salah satu bentuk yang terdapat dalam tanda ( ) lalu tuliskan di kolom yang tersedia!",
    promptHtml:
      "<p>あ、新しい店ができましたね。私はちょっとこの店を<strong>（見ようと思っています／見ようと思います／見るつもりです／見る予定です）</strong>。</p>",
    answer: "見ようと思います",
    correctHtml:
      "<p>あ、新しい店ができましたね。私はちょっとこの店を<strong>見ようと思います</strong>。</p>",
    explanationHtml:
      "<p>Kalimat di atas, mengindikasikan bahwa pembicara baru mengetahui kalau ada toko baru, jadi selain pola ようと思う, pola lain tidak bisa digunakan.</p>"
  }
];
