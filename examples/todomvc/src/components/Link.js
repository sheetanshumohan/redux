import React, { FC, ReactNode } from 'react';
import classnames from 'classnames';

interface LinkProps {
  active: boolean;
  children: ReactNode;
  setFilter: () => void;
}

const Link: FC<LinkProps> = ({ active, children, setFilter }) => (
  <a
    className={classnames({ selected: active })}
    style={{ cursor: 'pointer' }}
    onClick={() => setFilter()}
  >
    {children}
  </a>
);

export default Link;