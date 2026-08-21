import React from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import FilterLink from '../containers/FilterLink';
import { clearCompleted } from '../todos/todosSlice';
import { selectActiveCount, selectCompletedCount } from '../todos/todosSelectors';
import { SHOW_ALL, SHOW_COMPLETED, SHOW_ACTIVE } from '../todos/todoFilters';

const FILTER_TITLES = {
  [SHOW_ALL]: 'All',
  [SHOW_ACTIVE]: 'Active',
  [SHOW_COMPLETED]: 'Completed'
};

const Footer: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeCount = useAppSelector(selectActiveCount);
  const completedCount = useAppSelector(selectCompletedCount);

  const itemWord = activeCount === 1 ? 'item' : 'items';

  const handleClearCompleted = () => {
    dispatch(clearCompleted());
  };

  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount || 'No'}</strong> {itemWord} left
      </span>
      <ul className="filters">
        {Object.keys(FILTER_TITLES).map(filter => (
          <li key={filter}>
            <FilterLink filter={filter}>{FILTER_TITLES[filter]}</FilterLink>
          </li>
        ))}
      </ul>
      {!!completedCount && (
        <button className="clear-completed" onClick={handleClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  );
};

export default Footer;