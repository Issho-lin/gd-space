import { Form } from '@components'
import { Checkbox, InputNumber } from 'antd'
import { NOTICE_METHOD_OPTIONS } from '../const'
import User from '@/pages/operate/scene/create/user'
import OrgTree from '@/pages/operate/scene/create/orgTree'
import styles from './index.module.less'
import { useEffect, useState } from 'react'
import { useApi } from '@hooks'

interface IProps {
  value?: any
  onChange?: (v: any) => void
  authOrg?: any[]
}

const Upgrade: React.FC<IProps> = ({ authOrg, onChange, value }) => {
  const onChangeSilenceTime = (v) => {
    console.log(v)
    onChange?.({
      ...value,
      silenceTime: v,
    })
  }

  const onChangeNoticeMethod = (e) => {
    console.log(e)
    onChange?.({
      ...value,
      noticeMethod: e,
    })
  }

  const onChangePushLevel = (orgIds: number[], _info: string[], extra: any) => {
    // setPushLevelName(info)
    // setPushLevel(orgIds)
    console.log(extra)
    if (extra.checked) {
      const pos = extra.node.pos.split('-')
      const paths: string[] = []
      let orgs = authOrg ?? []
      console.log(orgs)
      for (let i = 1; i < pos.length; i++) {
        console.log(+pos[i])
        const cur = orgs[+[pos[i]]]
        paths.push(cur.title)
        orgs = cur.children
      }
      console.log(paths)
      onChange?.({
        ...value,
        pushLevel: orgIds,
        pushLevelName: [
          ...(value?.pushLevelName ?? []),
          { id: extra.node.key, path: paths.join('>') },
        ],
      })
    } else {
      onChange?.({
        ...value,
        pushLevel: orgIds,
        pushLevelName: value?.pushLevelName?.filter((item) => item.id !== extra.node.key),
      })
    }
  }

  // 获取通知对象
  const { useOrgUser } = useApi('Account')
  const { fetchUserByOrgIds, userList } = useOrgUser()

  // 通知对象
  const [allUserList, setAllUserList] = useState<typeof userList>([])

  useEffect(() => {
    ;(async () => {
      if (!value?.pushLevel?.length) {
        return
      }
      const data = await fetchUserByOrgIds({ orgIds: value.pushLevel.join(',') })
      if (!data) {
        return
      }
      setAllUserList(data)
    })()
  }, [fetchUserByOrgIds, value?.pushLevel])

  const onChangeUserList = (v) => {
    console.log(v)
    onChange?.({
      ...value,
      alarmUpgradeUserRequestList: v,
    })
  }

  useEffect(() => {
    console.log(value)
  }, [value])

  return (
    <>
      <Form.Item className={styles.form_item_text}>
        若告警&nbsp;&nbsp;
        <InputNumber min={0} onChange={onChangeSilenceTime} value={value?.silenceTime} />
        &nbsp;&nbsp;分钟 未恢复，将
      </Form.Item>
      <Form.Item label="通知方式" required>
        <Checkbox.Group onChange={onChangeNoticeMethod} value={value?.noticeMethod}>
          {NOTICE_METHOD_OPTIONS.filter((item) => item.value !== '1').map((item) => (
            <Checkbox key={item.value} value={item.value}>
              {item.label}
            </Checkbox>
          ))}
        </Checkbox.Group>
      </Form.Item>
      <Form.Item label="推送层级" required>
        <OrgTree treeData={authOrg} value={value?.pushLevel} onChange={onChangePushLevel} />
      </Form.Item>
      <Form.Item
        label="通知人员"
        required
        // fieldKey={[fieldKey, 'messageUserList']}
      >
        <User
          data={allUserList}
          value={value?.alarmUpgradeUserRequestList}
          onChange={onChangeUserList}
        />
      </Form.Item>
    </>
  )
}
export default Upgrade
