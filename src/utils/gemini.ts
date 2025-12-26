import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(API_KEY);

/**
 * Gemini APIを使用して自然な口コミ文章を生成する
 */
export const generateChefReview = async (genre: string, phrases: string[]): Promise<string> => {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('API_KEY_MISSING');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite-preview-02-05' });

  const prompt = `
あなたは世界で最も優れたGoogleマップの口コミレビュアーです。
ユーザーが選択した「お店ジャンル」と「キーワード」をもとに、まるで本物の客が書いたような、温かみのある自然な日本語の口コミを作成してください。

### 条件
- ジャンル: ${genre}
- 使用キーワード: ${phrases.join(', ')}

### 指示
- 機械的な文章（「〜です。〜ます。」の単調な繰り返し）を避けてください。
- **重要：アスタリスク（*）は絶対に、一文字も使用しないでください。太字や箇条書きの記号としての使用も厳禁です。**
- **特定の店名（[店名] や 〇〇店 など）は入れないでください。**

### 出力形式
- プレーンテキストのみ
- 記号による装飾なし
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // プロンプトを無視してアスタリスクが生成された場合のガードレール
    return text.replace(/\*/g, '').trim();
  } catch (error: any) {
    console.error('Detailed Gemini API Error:', error);
    // ユーザーフレンドリーなエラーメッセージに変換
    if (error.message?.includes('404')) {
      throw new Error('MODEL_NOT_FOUND');
    }
    if (error.message?.includes('403')) {
      throw new Error('API_KEY_INVALID');
    }
    throw error;
  }
};
