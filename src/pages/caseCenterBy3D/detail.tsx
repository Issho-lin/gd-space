import type { CaseCenterBy3D } from '@api'
import styles from './detail.module.less'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useApi } from '@hooks'
import { Icon } from '@components'
import dayjs from 'dayjs'
import { message, Modal } from 'antd'
import { ExclamationCircleFilled } from '@ant-design/icons'
import EventEmitter from 'events'

const emitter = new EventEmitter()
const { confirm } = Modal

const Detail: React.FC<{
  data?: CaseCenterBy3D.CaseInfo
  visible: boolean
  isCs: boolean
  goHome: () => void
}> = ({ data, visible, isCs, goHome }) => {
  const [needQueue, setNeedQueue] = useState(false)
  const [effective, setEffective] = useState(true)
  const [isOvertime, setIsOvertime] = useState(false)
  const [isView, setIsView] = useState(false)
  const [viewStartTime, setViewStartTime] = useState<dayjs.Dayjs | undefined>(undefined)

  const { useCsCaseApi } = useApi('CaseCenterBy3D')
  const {
    cancelQueue,
    findCurrentQueue,
    createCsQueueDetail,
    queueId,
    setQueueId,
    queueInfo,
    setQueueInfo,
  } = useCsCaseApi()

  const reset = useCallback(() => {
    setNeedQueue(false)
    setQueueId(undefined)
    setQueueInfo(undefined)
    setEffective(true)
    setIsView(false)
    setIsOvertime(false)
  }, [setQueueId, setQueueInfo])

  useEffect(() => {
    if (visible) {
      if (isCs && data?.id) {
        createCsQueueDetail({ caseId: data?.id })
      } else {
        setNeedQueue(false)
      }
    } else {
      reset()
    }
  }, [createCsQueueDetail, data?.id, isCs, reset, visible])

  const fetchQueueInfo = useCallback(
    (type: string) => {
      if (queueId && data?.id) {
        findCurrentQueue({ caseId: data?.id, id: queueId }, () => {
          if (type === 'refresh') {
            message.success('刷新成功')
          }
        })
      }
    },
    [data?.id, findCurrentQueue, queueId],
  )

  useEffect(() => {
    const timer = setInterval(fetchQueueInfo, 30000)
    fetchQueueInfo('find')
    return () => clearInterval(timer)
  }, [fetchQueueInfo])

  const onClose = useCallback(() => {
    if (queueId) {
      cancelQueue({ id: queueId }, reset)
    }
  }, [cancelQueue, queueId, reset])

  useEffect(() => {
    if (queueInfo?.beforeCount === 0 && queueInfo?.effective) {
      // 已经到可以进入的时间 这个时候停留时间 超过10分钟超时
      let time = 0
      const timer = setInterval(() => {
        time += 1
        if (time === 60 * 10) {
          if (queueId) {
            cancelQueue({ id: queueId }, () => setIsOvertime(true))
          }
        }
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [cancelQueue, queueId, queueInfo?.beforeCount, queueInfo?.effective])

  useEffect(() => {
    if (queueInfo) {
      setIsOvertime(!queueInfo?.effective)
      setEffective(queueInfo?.effective || false)

      if (queueInfo?.beforeCount === 0 && queueInfo?.effective) {
        setNeedQueue(false)
      } else if (queueInfo?.beforeCount !== 0 && queueInfo?.effective) {
        setNeedQueue(true)
      }

      if (!queueInfo?.effective) {
        onClose()
        goHome()
      }
    }
  }, [cancelQueue, goHome, onClose, queueId, queueInfo])

  //重新排队
  const handleRequeue = useCallback(() => {
    if (data?.id) {
      createCsQueueDetail({ caseId: data.id })
      reset()
    }
  }, [createCsQueueDetail, data?.id, reset])

  //立即进入
  const goInView = useCallback(() => {
    setIsView(true)
    setViewStartTime(dayjs())
  }, [])

  //进入后10分钟提醒要续时，每次续约5分钟，不续约则退回到首页
  useEffect(() => {
    if (isView && viewStartTime) {
      let flag = false

      const timer = setInterval(() => {
        const minutesElapsed = dayjs().diff(viewStartTime, 'minute')
        if (minutesElapsed >= 10 && minutesElapsed < 30) {
          flag = false
          confirm({
            title: `你已经停留已超过${minutesElapsed}分钟，是否继续续费5分钟?`,
            icon: <ExclamationCircleFilled />,
            okText: '是',
            cancelText: '否',
            onOk() {
              console.log('OK')
              flag = true
            },
            onCancel() {
              onClose()
              goHome()
              flag = true
            },
          })

          //如果30妙没有操作，没有点击是或否，则退出返回首页
          setTimeout(() => {
            if (!flag) {
              onClose()
              goHome()
              Modal.destroyAll()
            }
          }, 30000)
        }

        //超过30分钟自动退回到首页
        if (minutesElapsed >= 30) {
          onClose()
          goHome()
          Modal.destroyAll()
        }
      }, 300000) // 5 minutes
      return () => clearInterval(timer)
    }
  }, [goHome, isView, onClose, viewStartTime])

  useEffect(() => {
    if (!visible) {
      onClose()
    }
  }, [onClose, visible])

  //监听页面刷新和关闭
  useEffect(() => {
    const handleBeforeUnload = () => {
      onClose()
      return '' // 某些浏览器需要显式返回一个字符串
    }

    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [onClose])

  //监听退出登录
  useEffect(() => {
    emitter.on('goOut3d', () => {
      onClose()
    })
  }, [onClose])

  const iframeRef = useRef<HTMLIFrameElement>(null)

  return visible ? (
    <div className={styles.detail}>
      {!isView ? (
        <>
          <div
            className={styles.back}
            onClick={() => {
              onClose()
              goHome()
            }}
          >
            <Icon color="#2F88FD" size={14} name="backBy3D" /> &nbsp; 返回案例中心
          </div>
          <div className={styles.content}>
            <div className={styles.title}>{data?.caseTitle}</div>
            {needQueue ? (
              <div className={styles.queue}>
                <div className={styles.icon}>
                  <Icon name="queueing" size={50} color="#A2CAFC" />
                </div>
                <div>
                  <div className={styles.high}>排队中，请稍后......</div>
                  <div className={styles.nomal}>
                    您的位置是第 <span className={styles.num}>{queueInfo?.beforeCount || 0}</span>{' '}
                    位， 前面还有{' '}
                    <span className={styles.num}>{(queueInfo?.beforeCount || 0) - 1}</span>{' '}
                    位，请稍后
                  </div>
                  <div className={styles.updata} onClick={() => fetchQueueInfo('refresh')}>
                    刷新
                  </div>
                </div>
              </div>
            ) : isOvertime ? (
              <div className={styles.overtime}>
                <div className={styles.icon}>
                  <Icon name="requeue" size={40} color="#A2CAFC" />
                </div>
                <div>
                  <div className={styles.nomal}>
                    您已停留此页面有10分钟，
                    <br />
                    请重新排队进入
                  </div>
                  <div className={styles.updata} onClick={handleRequeue}>
                    刷新
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.goIn} onClick={goInView}>
                立即进入
              </div>
            )}
          </div>
        </>
      ) : (
        <div className={styles.viewInfo}>
          <div className={styles.top}>
            <div className={styles.title}>
              {data?.caseTitle}

              <div
                className={styles.back}
                onClick={() => {
                  onClose()
                  goHome()
                }}
              >
                <Icon color="#2F88FD" size={14} name="backBy3D" /> &nbsp; 返回案例中心
              </div>
            </div>
            <div className={styles.introduction}>{data?.caseIntroduction}</div>
          </div>
          <div className={styles.iframe}>
            <iframe
              ref={iframeRef}
              src={data?.caseAddress}
              style={{ width: '100%', height: '100%' }}
              allowFullScreen={true}
            />
          </div>
        </div>
      )}
    </div>
  ) : null
}

export default Detail
