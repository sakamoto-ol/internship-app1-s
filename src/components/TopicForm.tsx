import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { createTopic } from '../utils';

interface TopicFormProps {
  onTopicCreated?: () => void;
}

export default function TopicForm({ onTopicCreated }: TopicFormProps) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [items, setItems] = useState(['']);
  const [validated, setValidated] = useState(false);

  const handleAddItem = () => {
    setItems([...items, '']);
  };

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length > 1) {
      const newItems = [...items];
      newItems.splice(index, 1);
      setItems(newItems);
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

    // Filter out empty items
    const filteredItems = items.filter(item => item.trim() !== '');
    
    if (filteredItems.length === 0) {
      alert('少なくとも1つの日程を入力してください。');
      return;
    }

    createTopic(title, message, filteredItems);
    
    // Reset form
    setTitle('');
    setMessage('');
    setItems(['']);
    setValidated(false);
    
    if (onTopicCreated) {
      onTopicCreated();
    }
  };

  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit} className="mb-4">
      <h2>新しいトピックを作成</h2>
      
      <Form.Group className="mb-3" controlId="topicTitle">
        <Form.Label>タイトル</Form.Label>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <Form.Control.Feedback type="invalid">
          タイトルを入力してください。
        </Form.Control.Feedback>
      </Form.Group>
      
      <Form.Group className="mb-3" controlId="topicMessage">
        <Form.Label>メッセージ</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>日程</Form.Label>
        {items.map((item, index) => (
          <div key={index} className="d-flex mb-2">
            <Form.Control
              type="text"
              value={item}
              onChange={(e) => handleItemChange(index, e.target.value)}
              placeholder="例: 10/23(金) 13:00～"
              required={index === 0}
            />
            <Button 
              variant="outline-danger" 
              className="ms-2"
              onClick={() => handleRemoveItem(index)}
              disabled={items.length === 1}
            >
              削除
            </Button>
          </div>
        ))}
        <Button variant="outline-secondary" onClick={handleAddItem}>
          日程を追加
        </Button>
      </Form.Group>
      
      <Button variant="primary" type="submit">
        トピックを作成
      </Button>
    </Form>
  );
}
