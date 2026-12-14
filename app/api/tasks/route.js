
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
  id: typeof body.id === 'string' ? body.id : crypto.randomUUID(),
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

// PATCH: Update a task
export async function PATCH(request) {
  try {
    const body = await request.json()

    const task = tasks.find((item) => item.id === body.id)

    if (!task) {
      return Response.json(
        { message: 'Task not found' },
        { status: 404 }
      )
    }

    if (typeof body.text === 'string') {
      const text = body.text.trim()

      if (text.length === 0 || text.length > 50) {
        return Response.json(
          { message: 'Invalid task text' },
          { status: 400 }
        )
      }

      task.text = text
    }

    if (typeof body.done === 'boolean') {
      task.done = body.done
    }

    return Response.json(task)
  } catch {
    return Response.json(
      { message: 'Invalid request' },
      { status: 400 }
    )
  }
}

// DELETE: Delete a task
export async function DELETE(request) {
  try {
    const body = await request.json()

    tasks = tasks.filter((task) => task.id !== body.id)

    return Response.json({ success: true })
  } catch {
    return Response.json(
      { message: 'Invalid request' },
      { status: 400 }
    )
  }
}
