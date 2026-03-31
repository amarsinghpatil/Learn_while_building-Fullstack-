import React from 'react'

function Items({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.objectID}>
          <span>
            <a href={item.url}>  {item.title}</a>
          </span>
          <span>{item.author}</span>
          <span>{item.num_comments}</span>
          <span>{item.points}</span>
        </li>
      ))}
    </ul>
  )
}

export default Items