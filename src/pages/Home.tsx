import { useState } from 'react';
import { Container } from 'react-bootstrap';
import TopicForm from '../components/TopicForm';
import TopicList from '../components/TopicList';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTopicCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <Container className="py-4">
      <h1 className="mb-4">スケジュール調整アプリ</h1>

      <TopicForm onTopicCreated={handleTopicCreated} />

      <TopicList refreshTrigger={refreshTrigger} />
    </Container>
  );
}
