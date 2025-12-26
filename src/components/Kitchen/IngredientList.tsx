import type { Category } from '../../utils/chef';

type Props = {
  categories: Category[];
  selectedPhrases: string[];
  onTogglePhrase: (phrase: string) => void;
};

export const IngredientList = ({ categories, selectedPhrases, onTogglePhrase }: Props) => {
  return (
    <div className="space-y-6">
      {categories.map((category) => (
        <div key={category.label}>
          <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">
            {category.label}
          </h3>
          <div className="flex flex-wrap gap-2">
            {category.phrases.map((phrase) => {
              const isSelected = selectedPhrases.includes(phrase);
              return (
                <button
                  key={phrase}
                  onClick={() => onTogglePhrase(phrase)}
                  className="inline-flex items-center px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer select-none"
                  style={{
                    backgroundColor: isSelected ? '#F97316' : '#F5EDE3',
                    color: isSelected ? 'white' : '#374151',
                    boxShadow: isSelected ? '0 4px 6px -1px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  {isSelected && <span className="mr-1">✓</span>}
                  {phrase}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
