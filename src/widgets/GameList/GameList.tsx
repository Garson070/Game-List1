import { useMemo, useState } from 'react';

import { useGetGamesQuery } from '@/entities/game/api/gamesApi';
import GameCard from '@/entities/game/ui/GameCard';
import PragmaticPlayIcon from '@/shared/ui/PragmaticPlayIcon/PragmaticPlayIcon';
import Loader from '@/shared/ui/Loader/Loader';
import GamesToolbar from '@/widgets/GamesToolbar/GamesToolbar';

import { useInfiniteScroll } from './useInfiniteScroll';
import styles from './GameList.module.scss';

const PAGE_SIZE = 20;

const GameList = () => {
  const { data, isLoading, error } = useGetGamesQuery();

  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [gameType, setGameType] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const gameTypes = useMemo(() => {
    if (!data) return [];

    return [...new Set(data.result.map((game) => game.gameTypeID))];
  }, [data]);

  const filteredGames = useMemo(() => {
    if (!data) return [];

    return data.result.filter((game) => {
      const matchesSearch = game.gameName
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      const matchesGameType = gameType === '' || game.gameTypeID === gameType;

      return matchesSearch && matchesGameType;
    });
  }, [data, searchQuery, gameType]);

  // Сбрасываем окно в хендлерах, а не в эффекте, — без лишних ре-рендеров.
  const handleSearchSubmit = () => {
    setSearchQuery(searchInput.trim());
    setVisibleCount(PAGE_SIZE);
  };

  const handleGameTypeChange = (value: string) => {
    setGameType(value);
    setVisibleCount(PAGE_SIZE);
  };

  // Кламп: если после фильтрации игр стало меньше окна — не выходим за длину.
  const safeVisibleCount = Math.min(visibleCount, filteredGames.length);
  const hasMore = safeVisibleCount < filteredGames.length;

  const sentinelRef = useInfiniteScroll({
    hasMore,
    loadTrigger: safeVisibleCount,
    onLoadMore: () =>
      setVisibleCount((prev) =>
        Math.min(prev + PAGE_SIZE, filteredGames.length),
      ),
  });

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <h2 className={styles.error}>Ошибка загрузки данных</h2>;
  }

  return (
    <section className={styles.wrapper}>
      <GamesToolbar
        searchInput={searchInput}
        gameType={gameType}
        gameTypes={gameTypes}
        onSearchInputChange={setSearchInput}
        onSearchSubmit={handleSearchSubmit}
        onGameTypeChange={handleGameTypeChange}
      />

      <div className={styles.categoryHeader}>
        <PragmaticPlayIcon />
        <h2 className={styles.categoryTitle}>Pragmatic Play</h2>
      </div>

      <div className={styles.grid}>
        {filteredGames.slice(0, safeVisibleCount).map((game) => (
          <GameCard key={game.gameID} game={game} />
        ))}
      </div>

      {hasMore && (
        <div ref={sentinelRef} className={styles.loader}>
          <Loader />
        </div>
      )}

      {filteredGames.length === 0 && (
        <p className={styles.empty}>Ничего не найдено</p>
      )}
    </section>
  );
};

export default GameList;
