
/** @jest-environment node */

import { GET, POST } from './route'

describe('Tasks API', () => {
  test('GET: タスク一覧を取得できる', async () => {
    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(Array.isArray(data)).toBe(true)
  })

  test('POST: 新しいタスクを作成できる', async () => {
    const request = new Request('http://localhost/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: 'Study JavaScript' }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(201)
    expect(data.text).toBe('Study JavaScript')
    expect(data.done).toBe(false)
    expect(data.id).toBeDefined()
  })

  test('POST: 空のタスクを拒否する', async () => {
    const request = new Request('http://localhost/api/tasks', {
      method: 'POST',
      body: JSON.stringify({ text: '' }),
    })

    const response = await POST(request)

    expect(response.status).toBe(400)
  })

  test('POST: 50文字を超えるタスクを拒否する', async () => {
    const request = new Request('http://localhost/api/tasks', {
      method: 'POST',
      body: JSON.stringify({ text: 'a'.repeat(51) }),
    })

    const response = await POST(request)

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
})
