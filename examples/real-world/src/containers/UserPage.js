import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchUser, fetchStarred } from '../user/userSlice';
import User from '../components/User';
import Repo from '../components/Repo';
import List from '../components/List';
import zip from 'lodash/zip';

const UserPage: React.FC = () => {
  const { login } = useParams<{ login: string }>();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.user.entities.users[login.toLowerCase()]);
  const starredPagination = useAppSelector((state) => state.user.pagination.starredByUser[login.toLowerCase()] || { ids: [] });
  const starredRepos = useAppSelector((state) => starredPagination.ids.map((id) => state.user.entities.repos[id]));
  const starredRepoOwners = useAppSelector((state) => starredRepos.map((repo) => state.user.entities.users[repo.owner]));

  useEffect(() => {
    dispatch(fetchUser(login));
    dispatch(fetchStarred(login));
  }, [dispatch, login]);

  const handleLoadMoreClick = () => {
    dispatch(fetchStarred(login, true));
  };

  const renderRepo = ([repo, owner]: [any, any]) => {
    return <Repo repo={repo} owner={owner} key={repo.fullName} />;
  };

  if (!user) {
    return (
      <h1>
        <i>
          Loading {login}
          {"'s profile..."}
        </i>
      </h1>
    );
  }

  return (
    <div>
      <User user={user} />
      <hr />
      <List
        renderItem={renderRepo}
        items={zip(starredRepos, starredRepoOwners)}
        onLoadMoreClick={handleLoadMoreClick}
        loadingLabel={`Loading ${login}'s starred...`}
        {...starredPagination}
      />
    </div>
  );
};

export default UserPage;