import type { Genre } from '../../utils/chef';

type Props = {
  genres: Genre[];
  selectedGenreId: string;
  onSelectGenre: (genreId: string) => void;
};

export const GenreSelector = ({ genres, selectedGenreId, onSelectGenre }: Props) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {genres.map((genre) => {
        const isSelected = genre.id === selectedGenreId;
        return (
          <button
            key={genre.id}
            onClick={() => onSelectGenre(genre.id)}
            className="flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all duration-200 whitespace-nowrap shadow-md"
            style={{
              backgroundColor: isSelected ? '#F97316' : 'white',
              color: isSelected ? 'white' : '#374151',
              transform: isSelected ? 'scale(1.05)' : 'scale(1)',
              boxShadow: isSelected ? '0 10px 15px -3px rgba(0,0,0,0.1)' : '0 4px 6px -1px rgba(0,0,0,0.1)',
            }}
          >
            <span className="text-xl">{genre.emoji}</span>
            <span>{genre.name}</span>
          </button>
        );
      })}
    </div>
  );
};
