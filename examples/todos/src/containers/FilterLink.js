import React from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setVisibilityFilter } from '../visibilityFilter/visibilityFilterSlice';
import Link from '../components/Link';

interface FilterLinkProps {
  filter: string;
}

const FilterLink: React.FC<FilterLinkProps> = ({ filter }) => {
  const dispatch = useAppDispatch();
  const active = useAppSelector((state) => state.visibilityFilter === filter);

  const handleClick = () => {
    dispatch(setVisibilityFilter(filter));
  };

  return <Link active={active} onClick={handleClick} />;
};

export default FilterLink;