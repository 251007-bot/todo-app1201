
let tasks = []

// GET: Retrieve all tasks
export async function GET() {
  return Response.json(tasks)
}

// POST: Create a new task
export async function POST(request) {
  try {
    const body = await request.json()

    if (
      typeof body.text !== 'string' ||
      body.text.trim().length === 0 ||
      body.text.trim().length > 50
    ) {
      return Response.json(
        { message: 'Task text must be between 1 and 50 characters' },
        { status: 400 }
      )
    }

    const newTask = {
      id: crypto.randomUUID(),
      text: body.text.trim(),
      done: false,
    }

    tasks.push(newTask)

    return Response.json(newTask, { status: 201 })
  } catch {
    return Response.json(
      { message: 'Invalid request' },
      { status: 400 }
    )
  }
}
