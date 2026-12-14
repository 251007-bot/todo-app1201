
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoApp from './TodoApp'

const originalFetch = global.fetch

beforeEach(() => {
  localStorage.clear()
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({}),
  })
})

afterEach(() => {
  jest.restoreAllMocks()

  if (originalFetch) {
    global.fetch = originalFetch
  } else {
    delete global.fetch
  }
})

test('TODOを追加でき、APIにPOSTする', async () => {
  const user = userEvent.setup()
  render(<TodoApp />)

  await user.type(screen.getByRole('textbox', { name: 'やること' }), 'Study JavaScript')
  await user.click(screen.getByRole('button', { name: '追加' }))

  expect(screen.getByText('Study JavaScript')).toBeInTheDocument()

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      '/api/tasks',
      expect.objectContaining({ method: 'POST' })
    )
  })
})

test('TODOを完了にでき、APIにPATCHする', async () => {
  const user = userEvent.setup()

  localStorage.setItem(
    'todos',
    JSON.stringify([{ id: '1', text: 'Study JavaScript', done: false }])
  )

  render(<TodoApp />)

  await user.click(screen.getByRole('checkbox', { name: 'Study JavaScript' }))

  expect(screen.getByText('Study JavaScript')).toHaveStyle({
    textDecoration: 'line-through',
  })

  expect(global.fetch).toHaveBeenCalledWith(
    '/api/tasks',
    expect.objectContaining({ method: 'PATCH' })
  )
})

test('TODOを編集でき、APIにPATCHする', async () => {
  const user = userEvent.setup()

  localStorage.setItem(
    'todos',
    JSON.stringify([{ id: '1', text: 'Old task', done: false }])
  )

  render(<TodoApp />)

  await user.dblClick(screen.getByText('Old task'))

  const input = screen.getByRole('textbox', { name: 'Old taskを編集' })

  await user.clear(input)
  await user.type(input, 'New task')
  await user.keyboard('{Enter}')

  expect(screen.getByText('New task')).toBeInTheDocument()

  expect(global.fetch).toHaveBeenCalledWith(
    '/api/tasks',
    expect.objectContaining({ method: 'PATCH' })
  )
})

test('TODOを削除でき、APIにDELETEする', async () => {
  const user = userEvent.setup()

  localStorage.setItem(
    'todos',
    JSON.stringify([{ id: '1', text: 'Delete me', done: false }])
  )

  render(<TodoApp />)

  await user.click(screen.getByRole('button', { name: 'Delete meを削除' }))

  expect(screen.getByText('やることはありません')).toBeInTheDocument()

  expect(global.fetch).toHaveBeenCalledWith(
    '/api/tasks',
    expect.objectContaining({ method: 'DELETE' })
  )
})

test('完了済みTODOを削除できる', async () => {
  const user = userEvent.setup()

  localStorage.setItem(
    'todos',
    JSON.stringify([
      { id: '1', text: 'Finished task', done: true },
      { id: '2', text: 'Active task', done: false },
    ])
  )

  jest.spyOn(window, 'confirm').mockReturnValue(true)

  render(<TodoApp />)

  await user.click(screen.getByRole('button', { name: '完了済みを削除' }))

  expect(screen.queryByText('Finished task')).not.toBeInTheDocument()
  expect(screen.getByText('Active task')).toBeInTheDocument()

  expect(global.fetch).toHaveBeenCalledWith(
    '/api/tasks',
    expect.objectContaining({ method: 'DELETE' })
  )
})

test('すべて削除：キャンセルしたら何も消えない', async () => {
  const user = userEvent.setup()

  localStorage.setItem(
    'todos',
    JSON.stringify([{ id: '1', text: '牛乳を買う', done: false }])
  )

  jest.spyOn(window, 'confirm').mockReturnValue(false)

  render(<TodoApp />)

  await user.click(screen.getByRole('button', { name: 'すべて削除' }))

  expect(window.confirm).toHaveBeenCalledWith(
    'すべての TODO を削除しますか？'
  )

  expect(screen.getByText('牛乳を買う')).toBeInTheDocument()
})

test('すべて削除：OK なら全部消える', async () => {
  const user = userEvent.setup()

  localStorage.setItem(
    'todos',
    JSON.stringify([{ id: '1', text: '牛乳を買う', done: false }])
  )

  jest.spyOn(window, 'confirm').mockReturnValue(true)

  render(<TodoApp />)

  await user.click(screen.getByRole('button', { name: 'すべて削除' }))

  expect(screen.getByText('やることはありません')).toBeInTheDocument()
})
