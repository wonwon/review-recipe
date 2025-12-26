import { useState, useMemo } from 'react';
import { ChefHat, Sparkles, MapPin } from 'lucide-react';
import { GenreSelector } from './components/Kitchen/GenreSelector';
import { IngredientList } from './components/Kitchen/IngredientList';
import { RecipeCard } from './components/Dish/RecipeCard';
import { CheckInButton } from './components/Kitchen/CheckInButton';
import { generateChefReview, generateShopKeywords } from './utils/gemini';
import type { IngredientsData } from './utils/chef';
import type { Shop } from './utils/location';
import ingredientsData from './data/ingredients.json';

function App() {
  const data = ingredientsData as IngredientsData;
  const initialGenreId = data?.genres?.[0]?.id || '';
  const [selectedGenreId, setSelectedGenreId] = useState(initialGenreId);
  const [selectedPhrases, setSelectedPhrases] = useState<string[]>([]);
  
  // New states for Gemini generation
  const [generatedReview, setGeneratedReview] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // New states for Smart Check-in
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [shopPhrases, setShopPhrases] = useState<string[]>([]);
  const [isLoadingShopPhrases, setIsLoadingShopPhrases] = useState(false);

  // 選択中のジャンル
  const selectedGenre = useMemo(
    () => data.genres.find((g) => g.id === selectedGenreId),
    [selectedGenreId, data.genres]
  );

  // フレーズ選択のトグル
  const handleTogglePhrase = (phrase: string) => {
    setSelectedPhrases((prev) =>
      prev.includes(phrase)
        ? prev.filter((p) => p !== phrase)
        : [...prev, phrase]
    );
  };

  // ジャンル変更時に状態をリセット
  const handleSelectGenre = (genreId: string) => {
    setSelectedGenreId(genreId);
    setSelectedPhrases([]);
    setGeneratedReview('');
    setError(null);
    setSelectedShop(null);
    setShopPhrases([]);
  };

  // 店舗選択時の処理
  const handleSelectShop = async (shop: Shop) => {
    setSelectedShop(shop);
    setSelectedPhrases([]);
    setGeneratedReview('');
    setIsLoadingShopPhrases(true);
    
    try {
      // 店名から動的なキーワードを生成
      const keywords = await generateShopKeywords(shop.name, shop.type);
      setShopPhrases(keywords);
    } catch (err) {
      console.error('Failed to generate shop keywords:', err);
    } finally {
      setIsLoadingShopPhrases(false);
    }
  };

  // レビュー生成 (Gemini API 呼び出し)
  const handleGenerate = async () => {
    if (selectedPhrases.length === 0) return;

    setIsGenerating(true);
    setError(null);

    try {
      // 店名があればコンテキストに含める
      const context = selectedShop 
        ? `${selectedShop.name} (${selectedGenre?.name || ''})`
        : (selectedGenre?.name || '飲食店');

      const result = await generateChefReview(context, selectedPhrases);
      setGeneratedReview(result);
    } catch (err: any) {
      console.error('Generation failed:', err);
      setError(err.message || 'FAILED');
    } finally {
      setIsGenerating(false);
    }
  };

  // 全クリアボタン
  const handleClearAll = () => {
    setSelectedPhrases([]);
    setGeneratedReview('');
    setError(null);
  };

  const MAP_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''; // 同じキーを使用

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFF8F0' }}>
      {/* Header */}
      <header 
        className="text-white py-6 px-4 shadow-lg"
        style={{ background: 'linear-gradient(to right, #F97316, #EA580C)' }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChefHat className="w-10 h-10" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Review Recipe</h1>
              <p className="text-orange-100 text-sm">レビューレシピ</p>
            </div>
          </div>
          <Sparkles className="w-6 h-6 text-orange-200" />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Check-in Section */}
        <section>
          <CheckInButton onSelectShop={handleSelectShop} apiKey={MAP_API_KEY} />
        </section>

        {/* Genre Selector */}
        {!selectedShop && (
          <section>
            <GenreSelector
              genres={data.genres}
              selectedGenreId={selectedGenreId}
              onSelectGenre={handleSelectGenre}
            />
          </section>
        )}

        {/* Kitchen - Ingredient Selection */}
        <section className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedShop ? '📍' : selectedGenre?.emoji}</span>
                <h2 className="font-bold text-lg text-gray-800">
                  {selectedShop ? selectedShop.name : (selectedGenre?.name + 'のキーワード')}
                </h2>
              </div>
              {selectedShop && (
                <p className="text-xs text-gray-400 ml-8">現在地からチェックイン中</p>
              )}
            </div>
            {selectedPhrases.length > 0 && (
              <button
                onClick={handleClearAll}
                className="text-sm text-gray-500 hover:text-orange-500 transition-colors"
              >
                すべてクリア
              </button>
            )}
          </div>
          
          <div className="space-y-6">
            {/* 動的に生成されたお店固有フレーズ */}
            {selectedShop && (
              <div className="animate-fade-in">
                <h3 className="text-xs font-bold text-kitchen-orange mb-3 uppercase tracking-wider flex items-center gap-1" style={{ color: '#F97316' }}>
                  <Sparkles className="w-3 h-3" />
                  お店限定のおすすめフレーズ
                </h3>
                {isLoadingShopPhrases ? (
                  <div className="flex items-center gap-2 text-gray-400 text-sm py-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    AIが隠し味を考え中...
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {shopPhrases.map((phrase) => {
                      const isSelected = selectedPhrases.includes(phrase);
                      return (
                        <button
                          key={phrase}
                          onClick={() => handleTogglePhrase(phrase)}
                          className="inline-flex items-center px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer select-none"
                          style={{
                            backgroundColor: isSelected ? '#F97316' : '#FFF1E6',
                            color: isSelected ? 'white' : '#F97316',
                            border: isSelected ? 'none' : '1px solid #FFD8BA',
                            boxShadow: isSelected ? '0 4px 6px -1px rgba(0,0,0,0.1)' : 'none',
                          }}
                        >
                          {isSelected && <span className="mr-1">✓</span>}
                          {phrase}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 標準フレーズ */}
            <IngredientList
              categories={selectedGenre?.categories || []}
              selectedPhrases={selectedPhrases}
              onTogglePhrase={handleTogglePhrase}
            />
          </div>
        </section>

        {/* Dish - Generated Review */}
        <section>
          <RecipeCard
            review={generatedReview}
            phraseCount={selectedPhrases.length}
            isGenerating={isGenerating}
            onGenerate={handleGenerate}
            error={error}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm">
        <p>🍳 Review Recipe - 口コミ作成をかんたんに</p>
      </footer>
    </div>
  );
}

// 簡易ローダー
const Loader2 = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
);

export default App;
