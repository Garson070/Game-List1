import { FormEvent } from 'react';

import SearchGames from '@/features/search-games/ui/SearchGames';
import FilterGames from '@/features/filter-games/ui/FilterGames';
import Button from '@/shared/ui/Button/Button';

import styles from './GamesToolbar.module.scss';

interface GamesToolbarProps {
  searchInput: string;
  gameType: string;
  gameTypes: string[];

  onSearchInputChange: (value: string) => void;
  onSearchSubmit: () => void;
  onGameTypeChange: (value: string) => void;
}

const GamesToolbar = ({
  searchInput,
  gameType,
  gameTypes,
  onSearchInputChange,
  onSearchSubmit,
  onGameTypeChange,
}: GamesToolbarProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <div className={styles.toolbar}>
      <div className={styles.filterBox}>
        <label className={styles.filterLabel} htmlFor="game-type">
          Game Type
        </label>

        <FilterGames
          id="game-type"
          value={gameType}
          onChange={onGameTypeChange}
          options={gameTypes}
        />
      </div>

      <div className={styles.searchBox}>
        <label className={styles.searchLabel} htmlFor="game-search">
          Search
        </label>

        <form className={styles.search} onSubmit={handleSubmit}>
          <SearchGames
            id="game-search"
            value={searchInput}
            onChange={onSearchInputChange}
          />

          <Button type="submit">Search</Button>
        </form>
      </div>
    </div>
  );
};

export default GamesToolbar;
