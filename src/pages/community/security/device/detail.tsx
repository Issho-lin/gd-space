/*
 * @Author: linqibin
 * @Date: 2022-04-25 11:29:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:26:51
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceStatusSpan, Drawer, TdWithCopy } from '@/components'
import { DetailData } from './const'
import styles from './detail.module.less'

export type DetailType = {
  projectName: string
  deviceName: string
  deviceId: string
  deviceStatus: number
  space: string
  devGroupName: string
  publicArea: number | null
  devSceneName: string
  bindStatus: number
  supplierName: string
  lnglat: string
}

type PropsType = {
  visible: boolean
  onClose?: () => void

  data?: DetailType
  onRelease?: () => void
  onBind?: () => void
  onEdit?: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, data }) => {
  return (
    <Drawer title="视频设备详情" open={visible} onClose={onClose} width={750}>
      <div className={styles.content}>
        {/* <div className={styles['button-group']}>
          {data?.bindStatus === 1 ? (
            <FuncButton
              code={['edit', 'bind']}
              render={{
                edit: (
                  <Button icon="edit" type="primary" onClick={onEdit}>
                    编辑
                  </Button>
                ),
                bind: (
                  <Button icon="unbind" onClick={onRelease}>
                    解绑
                  </Button>
                ),
              }}
            />
          ) : (
            <FuncButton code={['bind']} onClick={onBind} />
          )}
        </div> */}
        <div className={styles.form}>
          {DetailData.map((item) => (
            <div className={styles['form-item']} key={item.key}>
              <label className={styles.label}>{item.label}：</label>
              {item.key === 'deviceStatus' && data ? (
                <DeviceStatusSpan status={data[item.key]} />
              ) : item.key === 'projectName' ? (
                <span style={{ maxWidth: 240 }} className="text-over-ellipsis">
                  <TdWithCopy>{data?.[item.key]}</TdWithCopy>
                </span>
              ) : (
                <span className={styles.value}>
                  {item.key === 'publicArea'
                    ? data?.[item.key] === null
                      ? '--'
                      : data?.[item.key] === 0
                      ? '否'
                      : '是'
                    : item.key === 'devSceneName'
                    ? data?.[item.key]?.replaceAll(',', '/')
                    : data?.[item.key]}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </Drawer>
  )
}
export default Detail
