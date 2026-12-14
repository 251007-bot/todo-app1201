
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoApp from './TodoApp'

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  jest.restoreAllMocks()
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
