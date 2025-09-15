/*
 * @Author: liuyue
 * @Date:  2022-06-16 09:42:28
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-27 16:43:15
 * @Description:  图例
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './index.vw.module.less'
import { Tooltip } from 'antd'
import { Icon } from '@/components'
import { useState } from 'react'

const MapLegend: React.FC<{
  mapLegend: any[]
  legendActive: any[]
  mapLegendChange: (i: any) => void
}> = ({ mapLegend, legendActive, mapLegendChange }) => {
  const [open, setOpen] = useState(false)
  const [hoverCode, setHoverCode] = useState<any>(undefined)

  return (
    <div>
      {mapLegend.length !== 0 && (
        <div className={styles.maplegend}>
          {mapLegend?.map((item: any) => {
            return (
              <Tooltip
                placement="top"
                title={item.title}
                key={item.code}
                visible={hoverCode === item.code && open && item.title}
              >
                <div
                  className={styles.mapLegendItem}
                  onMouseEnter={() => {
                    setOpen(true)
                    setHoverCode(item.code)
                  }}
                  onMouseLeave={() => {
                    setOpen(false)
                    setHoverCode(undefined)
                  }}
                >
                  <Icon
                    size={30}
                    name={item.code}
                    color={legendActive.includes(item.code) ? '#edeff3' : '#4e5e87'}
                    onClick={() => mapLegendChange(item)}
                  />
                </div>
              </Tooltip>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default MapLegend
