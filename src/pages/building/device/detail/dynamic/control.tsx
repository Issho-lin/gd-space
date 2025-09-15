/*
 * @Author: linqibin
 * @Date: 2024-03-18 10:39:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 15:17:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@components'
import styles from './control.module.less'
import { Switch } from 'antd'
import cx from 'classnames'

interface IProps {
  data: {
    Switch: string
    AirBlower: string
    Refrigeration: string
    Dehumidification: string
    ModeControl: string
    Heating: string
    Humidification: string
  }
  onChange?: (key: string, value: string) => void
}

const Control: React.FC<IProps> = ({ data, onChange }) => {
  return (
    <div className={styles.control}>
      <div className={styles.left}>
        <div className={styles.big_card}>
          <span className={styles.icon}>
            <Icon size={62} color="#ffffff" name="power" />
          </span>
          <span className={styles.tip}>开关机</span>
          <span>
            <Switch
              value={!!+data.Switch}
              onChange={(v) => onChange?.('Switch', `${+v}`)}
              checkedChildren="开"
              unCheckedChildren="关"
            />
          </span>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.right_item}>
          <div className={styles.small_card}>
            <div>
              <span className={styles.tip}>风机</span>
              <span>
                <Switch
                  value={!!+data.AirBlower}
                  onChange={(v) => onChange?.('AirBlower', `${+v}`)}
                  checkedChildren="开"
                  unCheckedChildren="关"
                  disabled={!+data.Switch}
                />
              </span>
            </div>
            <div>
              <span className={styles.icon}>
                <Icon name="fan" size={26} color="#ffffff" />
              </span>
            </div>
          </div>
          <div className={styles.small_card}>
            <div>
              <span className={styles.tip}>模式控制</span>
              <div className={cx(styles.mode, { [styles.disabled]: !+data.Switch })}>
                {/* <Switch value={!!(+data.Switch)} checkedChildren="开" unCheckedChildren="关"/> */}
                {/* <Radio.Group>
                  <Radio.Button value={0}>回风</Radio.Button>
                  <Radio.Button value={1}>送风</Radio.Button>
                </Radio.Group> */}
                <span
                  onClick={() => {
                    if (!+data.Switch) return
                    onChange?.('ModeControl', '0')
                  }}
                  className={cx({ [styles.active]: data.ModeControl !== '1' })}
                >
                  回风
                </span>
                <span
                  onClick={() => {
                    if (!+data.Switch) return
                    onChange?.('ModeControl', '1')
                  }}
                  className={cx({ [styles.active]: data.ModeControl === '1' })}
                >
                  送风
                </span>
              </div>
            </div>
            <div>
              <span className={styles.icon}>
                <Icon name="control" size={34} color="#ffffff" />
              </span>
            </div>
          </div>
          <div className={styles.small_card}>
            <div>
              <span className={styles.tip}>制热</span>
              <span>
                <Switch
                  value={!!+data.Heating}
                  onChange={(v) => onChange?.('Heating', `${+v}`)}
                  checkedChildren="开"
                  unCheckedChildren="关"
                  disabled={!+data.Switch}
                />
              </span>
            </div>
            <div>
              <span className={styles.icon}>
                <Icon name="heating" size={34} color="#ffffff" />
              </span>
            </div>
          </div>
        </div>
        <div className={styles.right_item}>
          <div className={styles.small_card}>
            <div>
              <span className={styles.tip}>制冷</span>
              <span>
                <Switch
                  value={!!+data.Refrigeration}
                  onChange={(v) => onChange?.('Refrigeration', `${+v}`)}
                  checkedChildren="开"
                  unCheckedChildren="关"
                  disabled={!+data.Switch}
                />
              </span>
            </div>
            <div>
              <span className={styles.icon}>
                <Icon name="zhileng" size={28} color="#ffffff" />
              </span>
            </div>
          </div>
          <div className={styles.small_card}>
            <div>
              <div className={styles.tip}>加湿</div>
              <span>
                <Switch
                  value={!!+data.Humidification}
                  onChange={(v) => onChange?.('Humidification', `${+v}`)}
                  checkedChildren="开"
                  unCheckedChildren="关"
                  disabled={!+data.Switch}
                />
              </span>
            </div>
            <div>
              <span className={styles.icon}>
                <Icon name="humidification" size={34} color="#ffffff" />
              </span>
            </div>
          </div>
          <div className={styles.small_card}>
            <div>
              <span className={styles.tip}>除湿</span>
              <span>
                <Switch
                  value={!!+data.Dehumidification}
                  onChange={(v) => onChange?.('Dehumidification', `${+v}`)}
                  checkedChildren="开"
                  unCheckedChildren="关"
                  disabled={!+data.Switch}
                />
              </span>
            </div>
            <div>
              <span className={styles.icon}>
                <Icon name="dehumidification" size={34} color="#ffffff" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Control
