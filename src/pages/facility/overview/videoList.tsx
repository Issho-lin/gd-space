/*
 * @Author: linqibin
 * @Date: 2025-03-31 10:44:43
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-08 14:06:22
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@hooks'
import { useEffect, useMemo, useState } from 'react'
import noSigal from '@/assets/img/community/noSignal.png'
import styles from './videoList.module.less'
import Video from '@/pages/integration/ioc/security/video'
import { Empty, Icon } from '@components'
import { Row } from 'antd'

interface IProps {
  projectId?: number
}

const VideoList: React.FC<IProps> = ({ projectId }) => {
  const {
    SelectionIoc: { useSecurityIocApi },
  } = useApi('Integration')
  const { fetchCameraList, cameraList } = useSecurityIocApi()

  // const [pageNum] = useState(1)

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchCameraList({ projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const [pageNum, setPageNum] = useState(1)

  const showVideoList = useMemo(() => {
    const startIdx = (pageNum - 1) * 4
    console.log(startIdx, startIdx + 4)
    return cameraList.filter((_, idx) => idx >= startIdx && idx < startIdx + 4)
  }, [cameraList, pageNum])

  return (
    <div className={styles.container}>
      {cameraList.length > 0 ? (
        <>
          {cameraList.length > 4 && (
            <Icon
              name="pre_screen"
              title="上一屏"
              color="#71a8fd"
              onClick={() => {
                if (pageNum <= 1) {
                  return
                }
                setPageNum((pre) => pre - 1)
              }}
            />
          )}
          {showVideoList.map((item) => {
            return (
              <div key={item.devId} className={styles.cell}>
                <div className={styles.video}>
                  {item.devId ? (
                    <Video
                      id={item.devId}
                      shouldplay={true}
                      style={{ width: '100%', height: '100%' }}
                    />
                  ) : (
                    <img src={noSigal} className={styles.empty} />
                  )}
                </div>
                <div className={styles.name}>{item.deviceName}</div>
              </div>
            )
          })}
          {cameraList.length > 4 && (
            <Icon
              name="next_screen"
              title="下一屏"
              color="#71a8fd"
              onClick={() => {
                if (pageNum > showVideoList.length / 4) {
                  return
                }
                setPageNum((pre) => pre + 1)
              }}
            />
          )}
        </>
      ) : (
        <Row style={{ width: '100%' }} justify="center">
          <Empty description="暂无视频" />
        </Row>
      )}
    </div>
  )
}
export default VideoList
