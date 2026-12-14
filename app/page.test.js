
import { render, screen } from '@testing-library/react'
import Home from './page'

jest.mock('@/components/TodoAppClient', () => {
  return function MockTodoAppClient() {
    return <div>TODO APP TEST</div>
  }
})

test('StudyFlowの見出しが表示される', () => {
  render(<Home />)

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: 'Welcome to StudyFlow',
    })
  ).toBeInTheDocument()
})

test('ウェルカムメッセージが表示される', () => {
  render(<Home />)

  expect(
    screen.getByText('YOUR PERSONAL STUDY SPACE')
  ).toBeInTheDocument()

  expect(
    screen.getByText(/Organize your studies/)
  ).toBeInTheDocument()
})

test('TODOアプリのコンポーネントが表示される', () => {
  render(<Home />)

  expect(screen.getByText('TODO APP TEST')).toBeInTheDocument()
})
