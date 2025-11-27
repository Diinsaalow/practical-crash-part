import books from '../db'

export async function GET() {
  return Response.json({
    message: 'Success',
    data: books,
  })
}

export async function POST(req: Request) {
  const { title, author } = await req.json()

  const newBook = {
    id: books.length + 1,
    title,
    author,
  }

  books.push(newBook)

  return Response.json({
    message: 'Book added successfully',
    data: newBook,
  })
}
