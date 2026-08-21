import React from 'react';
import FilterLink from '../containers/FilterLink';
import { useAppSelector } from '../../app/hooks';
import { selectVisibilityFilters } from '../features/visibilityFilter/visibilityFilterSlice';

const Footer: React.FC = () => {
  const visibilityFilters = useAppSelector(selectVisibilityFilters);

  return (
    <div>
      <span>Show: </span>
      <FilterLink filter={visibilityFilters.SHOW_ALL}>All</FilterLink>
      <FilterLink filter={visibilityFilters.SHOW_ACTIVE}>Active</FilterLink>
      <FilterLink filter={visibilityFilters.SHOW_COMPLETED}>Completed</FilterLink>
    </div>
  );
};

export default Footer;