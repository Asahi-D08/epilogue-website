import { fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

describe('epilogue landing page', () => {
  it('defaults to English content and keeps signup CTAs wired', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /epilogue/i })).toBeInTheDocument()
    expect(screen.getByText(/after the game ends/i)).toBeInTheDocument()
    expect(screen.getByText(/play games with you/i)).toBeInTheDocument()
    expect(screen.getAllByText(/epiloguebot/i).length).toBeGreaterThan(0)

    const signupLinks = screen.getAllByRole('link', { name: /reserve access/i })
    expect(signupLinks.length).toBeGreaterThan(0)
    expect(signupLinks.every(link => link.getAttribute('href') === '#signup')).toBe(true)
  })

  it('toggles to Chinese from the right-side language control', () => {
    render(<App />)

    expect(document.documentElement).toHaveAttribute('lang', 'en')

    const languageToggle = screen.getByRole('button', { name: /switch language to chinese/i })
    expect(languageToggle).toHaveTextContent('EN')

    fireEvent.click(languageToggle)

    expect(document.documentElement).toHaveAttribute('lang', 'zh-CN')
    expect(screen.getByText(/游戏结束后/i)).toBeInTheDocument()
    expect(screen.getByText(/陪你打游戏/)).toBeInTheDocument()
    expect(screen.getByText(/陪你读书/)).toBeInTheDocument()
    expect(screen.getByText(/陪你工作/)).toBeInTheDocument()
    expect(screen.getByText(/读取你的屏幕/)).toBeInTheDocument()
    const signupLinks = screen.getAllByRole('link', { name: /预约注册/ })
    expect(signupLinks.length).toBeGreaterThan(0)
    expect(signupLinks.every(link => link.getAttribute('href') === '#signup')).toBe(true)
    expect(screen.getByRole('button', { name: /switch language to english/i })).toHaveTextContent('中文')
  })
})
