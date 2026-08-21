import React from 'react';
import { Link } from 'react-router-dom';

interface RepoProps {
  repo: {
    name: string;
    description?: string;
  };
  owner: {
    login: string;
  };
}

const Repo: React.FC<RepoProps> = ({ repo, owner }) => {
  const { login } = owner;
  const { name, description } = repo;

  return (
    <div className="Repo">
      <h3>
        <Link to={`/${login}/${name}`}>{name}</Link>
        {' by '}
        <Link to={`/${login}`}>{login}</Link>
      </h3>
      {description && <p>{description}</p>}
    </div>
  );
};

export default Repo;