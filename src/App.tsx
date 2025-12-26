import { useState, useMemo } from 'react';
import { ChefHat, Sparkles } from 'lucide-react';
import { GenreSelector } from './components/Kitchen/GenreSelector';
import { IngredientList } from './components/Kitchen/IngredientList';
import { RecipeCard } from './components/Dish/RecipeCard';
import { generateChefReview } from './utils/gemini';
import type { IngredientsData } from './utils/chef';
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
    // 選択肢が変わったら以前のキーワードでの生成結果をクリア（オプション：今回は上書き可能にするのでそのまま）
  };

  // ジャンル変更時に状態をリセット
  const handleSelectGenre = (genreId: string) => {
    setSelectedGenreId(genreId);
    setSelectedPhrases([]);
    setGeneratedReview('');
    setError(null);
  };

  // レビュー生成 (Gemini API 呼び出し)
  const handleGenerate = async () => {
    if (selectedPhrases.length === 0) return;

    setIsGenerating(true);
    setError(null);

    try {
      const result = await generateChefReview(
        selectedGenre?.name || '飲食店',
        selectedPhrases
      );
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
        {/* Genre Selector */}
        <section>
          <GenreSelector
            genres={data.genres}
            selectedGenreId={selectedGenreId}
            onSelectGenre={handleSelectGenre}
          />
        </section>

        {/* Kitchen - Ingredient Selection */}
        <section className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{selectedGenre?.emoji}</span>
              <h2 className="font-bold text-lg text-gray-800">
                {selectedGenre?.name}のキーワード
              </h2>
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
          
          {selectedGenre && (
            <IngredientList
              categories={selectedGenre.categories}
              selectedPhrases={selectedPhrases}
              onTogglePhrase={handleTogglePhrase}
            />
          )}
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

export default App;
