import React from 'react'
import Like from './Like'
import Comment from './Comment'

function Post() {
  return (
    <div> 
        <h1> My first Post </h1>
        <Like />
        <Comment />
    </div>
  )
}

export default Post