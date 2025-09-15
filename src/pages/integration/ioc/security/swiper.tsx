/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-23 10:48:51
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Carousel, Col, Row } from 'antd'
import { useCallback, useMemo, useState } from 'react'
import chunk from 'lodash/chunk'
import Video from './video'
import Empty from '../common/empty'
import styles from './swiper.vw.module.less'
import type { CameraType } from '@/api/integration/securityIoc'

interface IP {
  data: CameraType[]
}

const Swiper: React.FC<IP> = ({ data }) => {
  const videoData = useMemo(() => {
    return chunk(data, 4)
  }, [data])

  const [active, setActive] = useState<number>(0)

  const afterChange = useCallback((next) => {
    setActive(next)
  }, [])
  if (!videoData.length) {
    return (
      <div className={styles['swiper-empty']}>
        <Empty />
      </div>
    )
  }
  return (
    <div className={styles.swiper}>
      <Carousel afterChange={afterChange} infinite={false}>
        {videoData.map((item, idx) => (
          // eslint-disable-next-line react/no-array-index-key
          <div key={idx}>
            <Row>
              {item.map((v) => (
                <Col key={v.devId} span={12}>
                  <Video id={v.devId} name={v.deviceName} shouldplay={active === idx} />
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </Carousel>
    </div>
  )
}
export default Swiper
