import React from 'react'
import styles from './toast.vw.module.less'
import { render } from 'react-dom'

const Toast: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <div className={styles.toast}>{children}</div>
}
export default Toast

interface IToast {
  title: string
  duration?: number
}

export function showToast({ title, duration = 2000 }: IToast) {
  const node = document.createElement('div')
  document.body.appendChild(node)
  node.classList.add(styles.toast_box)
  node.classList.add(styles.show_toast)
  render(<Toast>{title}</Toast>, node)
  setTimeout(() => {
    node.classList.remove(styles.show_toast)
    setTimeout(() => {
      document.body.removeChild(node)
    }, 250)
  }, duration)
}
