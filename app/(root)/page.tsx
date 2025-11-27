import React from 'react'

const Home = async () => {
  const response = await fetch('http://localhost:3000/api/books')

  const books = await response.json()

  console.log('The books are 1: ', books)

  return <div>Home</div>
}

export default Home
