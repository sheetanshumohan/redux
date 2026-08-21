import React from 'react';
import { useAppSelector } from '../../app/hooks';
import { selectAllPosts } from '../posts/postsSlice';

const Posts: React.FC = () => {
  const posts = useAppSelector(selectAllPosts);

  return (
    <ul>
      {posts.map((post, i) => (
        <li key={i}>{post.title}</li>
      ))}
    </ul>
  );
};

export default Posts;