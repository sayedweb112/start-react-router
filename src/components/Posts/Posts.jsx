import React from 'react'
import { useLoaderData } from 'react-router';
import Post from '../Post/Post';

const Posts = () => {
  const posts = useLoaderData();
  return (
    <div>
      <h3>This are my posts : {posts.length}</h3>
      {
        posts.map(post => <Post key={post.id} post={post}></Post>)
      }
    </div>
  );
};
export default Posts;