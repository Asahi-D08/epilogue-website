import { fireEvent, render, screen } from '@testing-library/react'
import App from './App.jsx'

describe('epilogue landing page', () => {
  it('defaults to English content and keeps signup CTAs wired', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'Epilogue' })).toBeInTheDocument()
    expect(screen.getByText(/shinku stays on your desktop/i)).toBeInTheDocument()
    expect(screen.getByText(/talk through your own api/i)).toBeInTheDocument()
    expect(screen.getByText(/japanese voice, optional/i)).toBeInTheDocument()
    expect(screen.getAllByText(/shinku/i).length).toBeGreaterThan(0)

    const baiduLinks = screen.getAllByRole('link', { name: /baidu netdisk/i })
    const githubLinks = screen.getAllByRole('link', { name: /^github$/i })
    expect(baiduLinks).toHaveLength(3)
    expect(githubLinks).toHaveLength(3)
    expect(baiduLinks.every(link => link.getAttribute('href') === 'https://pan.baidu.com/s/1wjxTfZ981szhskGTXoOgNA?pwd=0721')).toBe(true)
    expect(githubLinks.every(link => link.getAttribute('href') === 'https://github.com/Asahi-D08/desktop-pet-Epilogue')).toBe(true)
    expect([...baiduLinks, ...githubLinks].every(link => link.getAttribute('target') === '_blank')).toBe(true)
  })

  it('renders the falling feathers as decoration only', () => {
    const { container } = render(<App />)

    const featherLayer = container.querySelector('.feather-fall')
    expect(featherLayer).toHaveAttribute('aria-hidden', 'true')
    expect(featherLayer.querySelectorAll('.feather-drop img')).toHaveLength(12)
  })

  it('toggles to Chinese from the right-side language control', () => {
    render(<App />)

    expect(document.documentElement).toHaveAttribute('lang', 'en')

    const languageToggle = screen.getByRole('button', { name: /switch language to chinese/i })
    expect(languageToggle).toHaveTextContent('EN')

    fireEvent.click(languageToggle)

    expect(document.documentElement).toHaveAttribute('lang', 'zh-CN')
    expect(screen.getByText(/真红留在你的桌面上/)).toBeInTheDocument()
    expect(screen.getByText(/用你自己的接口聊天/)).toBeInTheDocument()
    expect(screen.getByText(/立绘跟着台词变/)).toBeInTheDocument()
    expect(screen.getByText(/日语语音，可以关掉/)).toBeInTheDocument()
    expect(screen.getByText(/可以看一眼屏幕/)).toBeInTheDocument()
    const baiduLinks = screen.getAllByRole('link', { name: /百度网盘/ })
    const githubLinks = screen.getAllByRole('link', { name: /^github$/i })
    expect(baiduLinks).toHaveLength(3)
    expect(githubLinks).toHaveLength(3)
    expect(baiduLinks.every(link => link.getAttribute('href') === 'https://pan.baidu.com/s/1wjxTfZ981szhskGTXoOgNA?pwd=0721')).toBe(true)
    expect(githubLinks.every(link => link.getAttribute('href') === 'https://github.com/Asahi-D08/desktop-pet-Epilogue')).toBe(true)
    expect([...baiduLinks, ...githubLinks].every(link => link.getAttribute('target') === '_blank')).toBe(true)
    expect(screen.getByRole('button', { name: /switch language to english/i })).toHaveTextContent('中文')
  })
})
