import { useEffect, useState } from 'react';
import { Container, Alert, Button } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router';
import { type Topic, getTopicById } from '../utils';
import AnswerForm from '../components/AnswerForm';

export default function Register() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [error, setError] = useState<string | null>(null);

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
      <h1>{topic.title} - 出欠登録</h1>

      <AnswerForm topic={topic} />

      <div className="mt-4">
        <Button onClick={() => navigate(`/detail?id=${topic.id}`)} variant="outline-secondary">
          トピック詳細に戻る
        </Button>
      </div>
    </Container>
  );
}
