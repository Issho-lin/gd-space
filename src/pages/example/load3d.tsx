import { useEffect, useState } from 'react'
import styles from './load3d.module.less'

const ThreeDLoading: React.FC = () => {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    setTimeout(() => {
      setWidth(100)
    }, 1000)
  }, [])

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <div className={styles.title} />
        <div className={styles.progress_container}>
          <div className={styles.progress_inner} style={{ width: width + '%' }} />
        </div>
      </div>
    </div>
  )
}
export default ThreeDLoading
