import React from 'react';

interface DetailedExplanationProps {
  children: React.ReactNode;
  title?: string;
}

export const DetailedExplanation: React.FC<DetailedExplanationProps> = ({ children, title = 'Explanation' }) => {
  return (
    <details>
      <summary>
        <h4>{title}</h4>
      </summary>
      {children}
    </details>
  );
};