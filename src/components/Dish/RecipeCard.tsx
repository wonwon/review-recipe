import { useState } from 'react';
import { Copy, Check, ChefHat, Sparkles, AlertCircle } from 'lucide-react';

type Props = {
  review: string;
  phraseCount: number;
  isGenerating: boolean;
  onGenerate: () => void;
  error?: string | null;
};

export const RecipeCard = ({ review, phraseCount, isGenerating, onGenerate, error }: Props) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!review) return;
    
    try {
      await navigator.clipboard.writeText(review);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📋</span>
          <h2 className="font-bold text-lg text-gray-800">完成レビュー</h2>
        </div>
        <span className="text-sm text-gray-500">
          {phraseCount}個の食材を選択中
        </span>
      </div>
      
      {/* Review Content Area */}
      <div 
        className="rounded-xl p-4 mb-4 min-h-[120px] relative flex flex-col justify-center transition-all duration-300"
        style={{ 
          backgroundColor: '#FFF8F0',
          border: isGenerating ? '2px dashed #F97316' : '2px solid transparent'
        }}
      >
        {isGenerating ? (
          <div className="flex flex-col items-center justify-center space-y-3 animate-pulse">
            <ChefHat className="w-10 h-10 text-kitchen-orange animate-bounce" style={{ color: '#F97316' }} />
            <p className="text-kitchen-orange font-medium" style={{ color: '#F97316' }}>調理中...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center space-y-2 text-red-500 p-2">
            <AlertCircle className="w-10 h-10" />
            <p className="text-center text-sm font-medium">
              {error === 'API_KEY_MISSING' ? 'APIキーが未設定です。' :
               error === 'MODEL_NOT_FOUND' ? 'モデルが見つかりません。名前を確認してください。' :
               error === 'API_KEY_INVALID' ? 'APIキーが無効、または権限がありません。' :
               `エラーが発生しました: ${error}`}
            </p>
          </div>
        ) : review ? (
          <p className="text-gray-800 leading-relaxed whitespace-pre-wrap animate-fade-in">
            {review}
          </p>
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-300">
            <ChefHat className="w-12 h-12 mb-2" />
            <p className="text-gray-400 text-center">
              キーワードを選んで<br />「調理する」をクリック！
            </p>
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={onGenerate}
          disabled={phraseCount === 0 || isGenerating}
          className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          style={{
            backgroundColor: '#F97316',
            color: 'white',
          }}
        >
          <Sparkles className="w-5 h-5" />
          {review ? '作り直す' : 'レビューを調理する'}
        </button>

        {review && !isGenerating && (
          <button
            onClick={handleCopy}
            className="w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-200 border-2"
            style={{
              borderColor: copied ? '#22C55E' : '#E5E7EB',
              backgroundColor: copied ? '#22C55E' : 'white',
              color: copied ? 'white' : '#374151',
            }}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                コピーしました！
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                結果をコピー
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
