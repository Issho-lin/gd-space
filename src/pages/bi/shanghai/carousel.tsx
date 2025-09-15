import Main from '@/layouts/main'
import styles from './carousel.module.less'
import { withFullScreen } from '@/hoc'
import { Back, Icon } from '@components'
import { useVideoFull } from '@/pages/community/security/device/player'
import { SplitScreen } from '@/pages/community/security/monitor/screen/split'
import noSigal from '@/assets/img/community/noSignal.png'
import cx from 'classnames'
import { useSplitScreen } from '@store/splitScreen'
import { useEffect, useRef } from 'react'
import { useApi } from '@hooks'
import Video from '@/pages/setting/platform/electronicMap/monitor/screen/video'
import { useNavigate } from 'react-router-dom'
import Header from './header'

const FullScreen = withFullScreen(<Icon name="fullPage" size={18} color="#222121" />)

const CarouselMonitor: React.FC = () => {
  const { useRandVideo } = useApi('SecurityVideo')
  const { getVideoList, videoList } = useRandVideo()

  const { isFull, onCheckFull, onClickFull } = useVideoFull()
  const { setSplitCount } = useSplitScreen()

  const timer1 = useRef<NodeJS.Timeout | null>(null)
  //   const timer2 = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setSplitCount(9)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  //   const [preList, setPreList] = useState<typeof videoList>([])
  //   const [nextList, setNextList] = useState<typeof videoList>([])

  //   const toggle = useRef(1)
  //   const [page, setPage] = useState(1)

  //   const getDeviceList = useCallback(async () => {
  //     const data = await getVideoList({ num: 3 })
  //     console.log('拉取数据..')

  //     if (toggle.current === 1) {
  //       console.log('第一页')
  //       setPreList(data)
  //     //   toggle.current = 2
  //     } else {
  //       console.log('第二页')
  //       setNextList(data)
  //     //   toggle.current = 1
  //     }
  //     if (timer2.current) {
  //       clearTimeout(timer2.current)
  //       timer2.current = null
  //     }

  //     timer2.current = setTimeout(() => {
  //       if (toggle.current === 1) {
  //         console.log('第一页显示')
  //         setNextList([])
  //         setPage(1)
  //         toggle.current = 2
  //       } else {
  //         console.log('第二页显示')
  //         setPreList([])
  //         setPage(2)
  //         toggle.current = 1
  //       }
  //       if (timer1.current) {
  //         clearTimeout(timer1.current)
  //         timer1.current = null
  //       }
  //       timer1.current = setTimeout(() => {
  //         getDeviceList()
  //       }, 1000 * 20)
  //     }, 1000 * 5)
  //     // eslint-disable-next-line react-hooks/exhaustive-deps
  //   }, [])

  useEffect(() => {
    getVideoList({ num: 9 })
    timer1.current = setInterval(() => {
      getVideoList({ num: 9 })
    }, 1000 * 35)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    return () => {
      if (timer1.current) {
        clearTimeout(timer1.current)
        timer1.current = null
      }
      //   if (timer2.current) {
      //     clearTimeout(timer2.current)
      //     timer2.current = null
      //   }
    }
  }, [])

  const navigate = useNavigate()

  return (
    <>
      <Header className={styles.header} />
      <Main
        className={cx(styles.content, styles['full-layout'], {
          [styles['full-screen']]: isFull,
        })}
      >
        <div id="split-screen-content" style={{ height: '100%', position: 'relative' }}>
          <h3 className={styles.split_header}>
            <Back
              onBack={() => navigate('/shwy/monitor-project')}
              text="返回"
              dir="rtl"
              className={styles.back}
            />
            <div className={styles.icons}>
              <FullScreen onCheck={onCheckFull} onClick={onClickFull} />
            </div>
          </h3>
          <SplitScreen
            style={{ height: 'calc(100% - 62px)' }}
            fixCount={9}
            itemStyle={{ backgroundColor: '#191919' }}
          >
            {videoList?.map((item, index) => (
              <div key={item.devId ?? index} className={styles.cell}>
                {item.devId ? (
                  <Video id={item.devId} name={`${item.projectName}/${item.deviceName}`} />
                ) : (
                  <img src={noSigal} className={styles.empty} />
                )}
              </div>
            ))}
          </SplitScreen>
        </div>
      </Main>
    </>
  )
}
export default CarouselMonitor
