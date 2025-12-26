/**
 * chef.ts - 選択されたフレーズを自然な文章に「調理」するロジック
 */

// 接続詞のバリエーション
const connectors = [
  'また、',
  'そして、',
  '特に、',
  'さらに、',
  'それから、',
  'あと、',
];

// 文末のバリエーション
const endings = [
  'です。',
  'でした。',
  'ですね。',
  'でした！',
  '！',
];

// ランダムに要素を選択
const pickRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// フレーズを句点で終わる形に整形
const formatPhrase = (phrase: string, isLast: boolean): string => {
  // すでに句読点で終わっている場合はそのまま
  if (phrase.endsWith('。') || phrase.endsWith('！') || phrase.endsWith('♪')) {
    return phrase;
  }
  // 最後のフレーズはバリエーション付き
  if (isLast) {
    return phrase + pickRandom(endings);
  }
  return phrase + '。';
};

/**
 * 選択されたフレーズを自然な口コミ文に調理する
 */
export const cookReview = (phrases: string[]): string => {
  if (phrases.length === 0) {
    return '';
  }

  if (phrases.length === 1) {
    return formatPhrase(phrases[0], true);
  }

  // 複数フレーズを接続詞でつなぐ
  const result: string[] = [];
  
  phrases.forEach((phrase, index) => {
    const isFirst = index === 0;
    const isLast = index === phrases.length - 1;
    
    if (isFirst) {
      result.push(formatPhrase(phrase, false));
    } else {
      const connector = pickRandom(connectors);
      result.push(connector + formatPhrase(phrase, isLast));
    }
  });

  return result.join('');
};

/**
 * レビューにオープニングを追加
 */
export const addOpening = (review: string, genreName: string): string => {
  const openings = [
    `${genreName}好きにはたまらない！`,
    `素敵な${genreName}でした。`,
    `とても良かったです。`,
    `リピート確定です！`,
  ];
  
  return pickRandom(openings) + review;
};

/**
 * レビューにクロージングを追加
 */
export const addClosing = (review: string): string => {
  const closings = [
    'また行きたいです！',
    'おすすめです！',
    'ぜひ行ってみてください！',
    'リピートします！',
  ];
  
  return review + pickRandom(closings);
};

export type Genre = {
  id: string;
  name: string;
  emoji: string;
  categories: Category[];
};

export type Category = {
  label: string;
  phrases: string[];
};

export type IngredientsData = {
  genres: Genre[];
};
