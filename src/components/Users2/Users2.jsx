import React, { use } from 'react'

const Users2 = ({userPromise}) => {
const users = use(userPromise)
console.log('users 2 suspense data loading',users)

  return (
    <div>Users2</div>
  );
};

export default Users2;