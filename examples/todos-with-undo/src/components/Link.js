import React, { FC, MouseEvent } from 'react';

interface LinkProps {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}

const Link: FC<LinkProps> = ({ active, children, onClick }) => {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClick();
  };

  if (active) {
    return <span>{children}</span>;
  }

  return (
    <a href="#" onClick={handleClick}>
      {children}
    </a>
  );
};

export default Link;