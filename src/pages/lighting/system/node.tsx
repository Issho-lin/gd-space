import { Dropdown, Menu, Popover } from 'antd'
import type { Graph, Node } from '@antv/x6'
import styles from './node.module.less'
import { Icon } from '@/components'
import defaultImg from '@/assets/img/device/default.png'
import startImg from '@/assets/img/device/start.png'
import { useEffect, useState } from 'react'
import LEDSvg from '@/assets/img/lighting/LED.svg'
import MCSvg from '@/assets/img/lighting/MC.svg'
import FCCSvg from '@/assets/img/lighting/FCC.svg'
import BSSvg from '@/assets/img/lighting/BS.svg'

const ShowImageMap = new Map([
  ['LED', LEDSvg],
  ['MC', MCSvg],
  ['FCC', FCCSvg],
  ['BS', BSSvg],
])

const CustomNode: React.FC<{
  node: Node
  graph?: Graph
  onContextMenu?: (key: string, node: Node) => void
}> = ({ node, graph, onContextMenu }) => {
  const {
    deviceName = '节点',
    effLightDeviceDataReals = [],
    isEdit = false,
    categoryKey,
  } = node.getData() || {}

  const showProductImage = ShowImageMap.get(categoryKey) || defaultImg

  const [visible, setVisible] = useState(false)

  useEffect(() => {
    graph?.on('blank:mousewheel', () => {
      setVisible(false)
    })
    graph?.on('cell:mousewheel', () => {
      setVisible(false)
    })
    return () => {
      graph?.off('blank:mousewheel')
      graph?.off('cell:mousewheel')
    }
  }, [graph])

  if (node.id === '-1') {
    return (
      <div className={styles.origin}>
        <img src={startImg} />
        <div className={styles.text}>起点</div>
        <Popover content="添加节点" trigger={['hover']} placement="right">
          <span className={styles.icon} onClick={() => onContextMenu?.('addChild', node)}>
            <Icon name="add" />
          </span>
        </Popover>
      </div>
    )
  }
  if (!isEdit) {
    return (
      <div className={styles['custom-node']}>
        {effLightDeviceDataReals?.length > 0 ? (
          <Popover
            content={
              <div className={styles.info}>
                <div className={styles.deviceData}>
                  {effLightDeviceDataReals?.map((item: any) => (
                    <div key={item.property} className={styles.dataItem}>
                      <span className={styles.label}>{item.propertyName}：</span>
                      <span className={styles.value}>{item.propertyValue}</span>
                    </div>
                  ))}
                </div>
              </div>
            }
            trigger={['click']}
            open={visible}
            onOpenChange={setVisible}
            // @ts-ignore
            getPopupContainer={() => document.getElementById('canvas')}
          >
            <div id={`img-${node.id}`} className={styles.img}>
              <img src={showProductImage || defaultImg} />
            </div>
          </Popover>
        ) : (
          <div id={`img-${node.id}`} className={styles.img}>
            <img src={showProductImage || defaultImg} />
          </div>
        )}
        <span className={styles.deviceName}>{deviceName}</span>
      </div>
    )
  }
  return (
    <div className={styles['custom-node']}>
      <div id={`img-${node.id}`} className={styles.img}>
        <img src={showProductImage || defaultImg} />
      </div>
      <span className={styles.deviceName}>{deviceName}</span>
      <Dropdown
        dropdownRender={() => (
          <Menu
            onClick={(e) => {
              onContextMenu?.(e.key, node)
            }}
          >
            <Menu.Item key="addChild">添加子节点</Menu.Item>
            {node.hasParent() && <Menu.Item key="addSibling">添加兄弟节点</Menu.Item>}
            <Menu.Item key="edit">编辑</Menu.Item>
            <Menu.Item key="delete">删除</Menu.Item>
          </Menu>
        )}
        trigger={['click']}
      >
        <span className={styles['actions-menu']} title="点击编辑节点">
          <Icon name="overflow" size={20} />
        </span>
      </Dropdown>
    </div>
  )
}

export default CustomNode
