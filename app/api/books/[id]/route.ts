import { collectFallbackRouteParams } from 'next/dist/build/segment-config/app/app-segments'
import books from '../../db'

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = +(await params).id
  const { title, author } = await req.json()

  const bookIndex = books.findIndex((book) => book.id === +id)

  if (bookIndex !== -1) {
    books[bookIndex] = {
      id,
      title,
      author,
    }
  }

  return Response.json({
    message: `Updated`,
    data: books,
  })
}
