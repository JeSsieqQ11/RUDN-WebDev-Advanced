import { useBoardFiltersStore } from "../../store/boardFilters";

export function BoardHeader() {
  const hideDone = useBoardFiltersStore((state) => state.hideDone);
  const toggleHideDone = useBoardFiltersStore((state) => state.toggleHideDone);

  return (
    <header>
      <h1>Канбан-доска</h1>
      <button onClick={toggleHideDone}>
        {hideDone ? "Показать все" : "Скрыть выполненные"}
      </button>
    </header>
  );
}