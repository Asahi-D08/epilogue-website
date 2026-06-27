import { render, screen } from '@testing-library/react'
import App from './App.jsx'

describe('epilogue landing page', () => {
  it('introduces the product brand and core promise', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /epilogue/i })).toBeInTheDocument()
    expect(screen.getByText(/游戏结束后/i)).toBeInTheDocument()
    expect(screen.getAllByText(/epiloguebot/i).length).toBeGreaterThan(0)
  })

  it('presents the expected product scenes and registration CTA', () => {
    render(<App />)

    expect(screen.getByText(/陪你打游戏/)).toBeInTheDocument()
    expect(screen.getByText(/陪你读书/)).toBeInTheDocument()
    expect(screen.getByText(/陪你工作/)).toBeInTheDocument()
    expect(screen.getByText(/读取你的屏幕/)).toBeInTheDocument()
    const signupLinks = screen.getAllByRole('link', { name: /预约注册/ })
    expect(signupLinks.length).toBeGreaterThan(0)
    expect(signupLinks.every(link => link.getAttribute('href') === '#signup')).toBe(true)
  })
})
