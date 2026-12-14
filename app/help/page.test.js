
import { render, screen } from '@testing-library/react'
import HelpPage from './page'

test('使い方の見出しが表示される', () => {
  render(<HelpPage />)

  expect(
    screen.getByRole('heading', { level: 1, name: '使い方' })
  ).toBeInTheDocument()
})

test('使い方の説明が3項目表示される', () => {
  render(<HelpPage />)

  const items = screen.getAllByRole('listitem')

  expect(items).toHaveLength(3)
  expect(items[0]).toHaveTextContent('Enter')
  expect(items[1]).toHaveTextContent('完了')
  expect(items[2]).toHaveTextContent('削除')
})
