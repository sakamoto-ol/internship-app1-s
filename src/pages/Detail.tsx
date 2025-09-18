import { useEffect, useState } from 'react';
import { Container, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router';
import { type Topic, getTopicById } from '../utils';
import AnswerList from '../components/AnswerList';

export default function Detail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const id = searchParams.get('id');
    if (!id) {
      setError('トピックIDが指定されていません。');
      return;
    }

    const foundTopic = getTopicById(id);
    if (!foundTopic) {
      setError('指定されたトピックが見つかりません。');
      return;
    }

    setTopic(foundTopic);
  }, [searchParams]);

  // Refresh answers every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshTrigger(prev => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
        <Button onClick={() => navigate('/')} variant="primary">
          ホームに戻る
        </Button>
      </Container>
    );
  }

  if (!topic) {
    return (
      <Container className="py-4">
        <p>読み込み中...</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1>{topic.title}</h1>

      {topic.message && (
        <Card className="mb-4">
          <Card.Body>
            <Card.Text>{topic.message}</Card.Text>
          </Card.Body>
        </Card>
      )}

      <h3>日程</h3>
      <ul className="mb-4">
        {topic.items.map(item => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ul>

      <AnswerList topic={topic} refreshTrigger={refreshTrigger} />

      <div className="mt-4">
        <Button onClick={() => navigate(`/register?id=${topic.id}`)} variant="primary" className="me-2">
          出欠を回答する
        </Button>
        <Button onClick={() => navigate('/')} variant="outline-secondary">
          ホームに戻る
        </Button>
      </div>
    </Container>
  );
}
