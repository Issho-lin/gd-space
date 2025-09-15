import FlowFixedNode from './Fixed'
import FlowNormalNode from './Normal'
import FlowReturnNode from './Return'
import SubFlowNode from './Sub'

interface IP {
  node: FlowDesignNodeData
}

const FlowNode: React.FC<IP> = ({ node }) => {
  return (
    <div className="flow-row-container">
      {node.type === '0' ? (
        <FlowFixedNode node={node} />
      ) : node.type === '3' ? (
        <SubFlowNode node={node} />
      ) : node.type === '4' ? (
        <FlowReturnNode node={node} />
      ) : (
        <FlowNormalNode node={node} />
      )}
      {node.childNode?.hasOwnProperty('name') && <FlowNode node={node.childNode} />}
    </div>
  )
}
export default FlowNode
