import { Col, Row } from 'antd'
import { createContext, useContext } from 'react'
import styles from './index.module.less'

interface IP {
  style?: React.CSSProperties
  labelStyle?: React.CSSProperties
  contentStyle?: React.CSSProperties
  children?: React.ReactNode
}

const Context = createContext<IP>({})

const Item: React.FC<{ label: string; span?: number; children?: React.ReactNode }> = ({ label, span = 12, children }) => {
  const { labelStyle, contentStyle } = useContext(Context)
  return (
    <Col span={span}>
      <div className={styles.label} style={labelStyle}>
        {label}
      </div>
      <div className={styles.value} style={contentStyle}>
        {children}
      </div>
    </Col>
  )
}

const Descriptions: React.FC<IP> & { Item: typeof Item } = ({
  children,
  style,
  labelStyle,
  contentStyle,
}) => {
  return (
    <Context.Provider value={{ labelStyle, contentStyle }}>
      <Row className={styles.descriptions} style={style}>
        {children}
      </Row>
    </Context.Provider>
  )
}

Descriptions.Item = Item

export default Descriptions
