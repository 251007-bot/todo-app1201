// components/Footer.test.js
import { render, screen } from '@testing-library/react'
import Footer from './Footer'

test('著作権表示が出る', () => {
  render(<Footer />)

  expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026')
})
