import { useEffect, useState } from 'react';
import { Card, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router';
import { type Topic, getTopics } from '../utils';

interface TopicListProps {
  refreshTrigger?: number;
}

export default function TopicList({ refreshTrigger = 0 }: TopicListProps) {
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    setTopics(getTopics());
  }, [refreshTrigger]);

  if (topics.length === 0) {
    return (
      <Card className="mt-4">
        <Card.Body>
          <Card.Text className="text-center">
            トピックがまだありません。新しいトピックを作成してください。
          </Card.Text>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div className="mt-4">
      <h2>トピック一覧</h2>
      <ListGroup>
        {topics.map((topic) => (
          <ListGroup.Item key={topic.id} action as={Link} to={`/detail?id=${topic.id}`}>
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-1">{topic.title}</h5>
              <small>{topic.items.length}件の日程</small>
            </div>
            {topic.message && <p className="mb-1">{topic.message}</p>}
            <small>
              日程: {topic.items.map(item => item.text).join(', ')}
            </small>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}
