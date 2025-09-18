import { Table, Badge } from 'react-bootstrap';
import { type Topic, getAnswersForTopic } from '../utils';

interface AnswerListProps {
  topic: Topic;
  refreshTrigger?: number;
}

export default function AnswerList({ topic }: AnswerListProps) {
  const answers = getAnswersForTopic(topic.id);

  if (answers.length === 0) {
    return <p className="text-center mt-4">まだ回答がありません。</p>;
  }

  const getAnswerDisplay = (answer: number) => {
    switch (answer) {
      case 0:
        return <Badge bg="success">◯</Badge>;
      case 1:
        return <Badge bg="warning">△</Badge>;
      case 2:
        return <Badge bg="danger">×</Badge>;
      default:
        return <Badge bg="secondary">?</Badge>;
    }
  };

  return (
    <div className="mt-4">
      <h3>回答一覧</h3>
      <Table striped bordered responsive>
        <thead>
          <tr>
            <th>名前</th>
            {topic.items.map((item) => (
              <th key={item.id}>{item.text}</th>
            ))}
            <th>コメント</th>
          </tr>
        </thead>
        <tbody>
          {answers.map((answer) => (
            <tr key={answer.id}>
              <td>{answer.name}</td>
              {topic.items.map((item) => {
                const answerItem = answer.items.find((ai) => ai.id === item.id);
                return (
                  <td key={item.id} className="text-center">
                    {answerItem ? getAnswerDisplay(answerItem.answer) : getAnswerDisplay(-1)}
                  </td>
                );
              })}
              <td>{answer.message}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
