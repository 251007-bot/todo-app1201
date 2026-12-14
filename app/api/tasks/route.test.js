
/** @jest-environment node */

import { GET, POST, PATCH, DELETE } from './route'

function createRequest(method, body) {
  return new Request('http://localhost/api/tasks', {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
}

async function createTask(text = 'Study JavaScript') {
  const response = await POST(
    createRequest('POST', { text })
  )
  return response.json()
}

describe('Tasks API', () => {
  test('GET: タスク一覧を取得できる', async () => {
    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(Array.isArray(data)).toBe(true)
  })

  test('POST: 新しいタスクを作成できる', async () => {
    const request = createRequest('POST', {
      text: 'Study JavaScript',
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(201)
    expect(data.text).toBe('Study JavaScript')
    expect(data.done).toBe(false)
    expect(data.id).toBeDefined()
  })

  test('POST: 空のタスクを拒否する', async () => {
    const response = await POST(
      createRequest('POST', { text: '' })
    )

    expect(response.status).toBe(400)
  })

  test('POST: 50文字を超えるタスクを拒否する', async () => {
    const response = await POST(
      createRequest('POST', { text: 'a'.repeat(51) })
    )

    expect(response.status).toBe(400)
  })

  test('POST: 不正なJSONを拒否する', async () => {
    const request = new Request('http://localhost/api/tasks', {
      method: 'POST',
      body: 'invalid json',
    })

    const response = await POST(request)

    expect(response.status).toBe(400)
  })

  test('PATCH: タスクを更新できる', async () => {
    const task = await createTask()

    const response = await PATCH(
      createRequest('PATCH', {
        id: task.id,
        text: 'Study React',
        done: true,
      })
    )

    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.text).toBe('Study React')
    expect(data.done).toBe(true)
  })

  test('PATCH: 存在しないタスクを拒否する', async () => {
    const response = await PATCH(
      createRequest('PATCH', {
        id: 'not-found',
        done: true,
      })
    )

    expect(response.status).toBe(404)
  })

  test('PATCH: 空のタスク名を拒否する', async () => {
    const task = await createTask()

    const response = await PATCH(
      createRequest('PATCH', {
        id: task.id,
        text: '',
      })
    )

    expect(response.status).toBe(400)
  })

  test('PATCH: 50文字を超えるタスク名を拒否する', async () => {
    const task = await createTask()

    const response = await PATCH(
      createRequest('PATCH', {
        id: task.id,
        text: 'a'.repeat(51),
      })
    )

    expect(response.status).toBe(400)
  })

  test('PATCH: 不正なJSONを拒否する', async () => {
    const request = new Request('http://localhost/api/tasks', {
      method: 'PATCH',
      body: 'invalid json',
    })

    const response = await PATCH(request)

    expect(response.status).toBe(400)
  })

  test('DELETE: タスクを削除できる', async () => {
    const task = await createTask()

    const response = await DELETE(
      createRequest('DELETE', { id: task.id })
    )

    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)

    const listResponse = await GET()
    const tasks = await listResponse.json()

    expect(tasks.some((item) => item.id === task.id)).toBe(false)
  })

  test('DELETE: 不正なJSONを拒否する', async () => {
    const request = new Request('http://localhost/api/tasks', {
      method: 'DELETE',
      body: 'invalid json',
    })

    const response = await DELETE(request)

    expect(response.status).toBe(400)
  })
})
