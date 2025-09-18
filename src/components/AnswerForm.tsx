import { useState } from 'react';
import { Button, Form, ButtonGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router';
import { type Topic, type AnswerItem, createAnswer } from '../utils';

interface AnswerFormProps {
  topic: Topic;
}

export default function AnswerForm({ topic }: AnswerFormProps) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>(
    Object.fromEntries(topic.items.map(item => [item.id, 1])) // Default to 不透明 (1)
  );
  const [validated, setValidated] = useState(false);

  const handleAnswerChange = (itemId: string, value: number) => {
    setAnswers({
      ...answers,
      [itemId]: value,
    });
  };

  const getButtonVariant = (itemId: string, value: number) => {
    return answers[itemId] === value 
      ? getVariantForValue(value) 
      : `outline-${getVariantForValue(value)}`;
  };

  const getVariantForValue = (value: number) => {
    switch (value) {
      case 0: return 'success'; // 出席
      case 1: return 'warning'; // 不透明
      case 2: return 'danger';  // 欠席
      default: return 'secondary';
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    const answerItems: AnswerItem[] = topic.items.map(item => ({
      id: item.id,
      answer: answers[item.id],
    }));

    createAnswer(topic.id, name, message, answerItems);

    // Navigate to complete page with topic ID
    navigate(`/complete?id=${topic.id}`);
  };

  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit}>
      <h2>出欠を回答</h2>

      <Form.Group className="mb-3" controlId="answerName">
        <Form.Label>名前</Form.Label>
        <Form.Control
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Form.Control.Feedback type="invalid">
          名前を入力してください。
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Label>日程の回答</Form.Label>
        {topic.items.map((item) => (
          <div key={item.id} className="mb-3">
            <Form.Label>{item.text}</Form.Label>
            <div>
              <ButtonGroup>
                <Button
                  variant={getButtonVariant(item.id, 0)}
                  onClick={() => handleAnswerChange(item.id, 0)}
                >
                  ◯ 出席
                </Button>
                <Button
                  variant={getButtonVariant(item.id, 1)}
                  onClick={() => handleAnswerChange(item.id, 1)}
                >
                  △ 不透明
                </Button>
                <Button
                  variant={getButtonVariant(item.id, 2)}
                  onClick={() => handleAnswerChange(item.id, 2)}
                >
                  × 欠席
                </Button>
              </ButtonGroup>
            </div>
          </div>
        ))}
      </Form.Group>

      <Form.Group className="mb-3" controlId="answerMessage">
        <Form.Label>コメント</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </Form.Group>

      <Button variant="primary" type="submit">
        回答を送信
      </Button>
    </Form>
  );
}
