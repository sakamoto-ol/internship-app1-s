import { useEffect, useState } from 'react';
import { Container, Alert, Button } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router';

export default function Complete() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [topicId, setTopicId] = useState<string | null>(null);

  useEffect(() => {
    // Try to get the topic ID from the URL
    const id = searchParams.get('id');
    if (id) {
      setTopicId(id);
    }
  }, [searchParams]);

  return (
    <Container className="py-4 text-center">
      <h1>回答が完了しました</h1>

      <Alert variant="success" className="my-4">
        出欠の回答が正常に登録されました。ありがとうございます。
      </Alert>

      {topicId ? (
        <Button onClick={() => navigate(`/detail?id=${topicId}`)} variant="primary" size="lg">
          トピック詳細に戻る
        </Button>
      ) : (
        <Button onClick={() => navigate('/')} variant="primary" size="lg">
          ホームに戻る
        </Button>
      )}
    </Container>
  );
}
