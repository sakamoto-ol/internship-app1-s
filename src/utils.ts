import { v4 as uuidv4 } from 'uuid';

// Types
export interface TopicItem {
  id: string;
  text: string;
}

export interface Topic {
  id: string;
  title: string;
  message: string;
  items: TopicItem[];
}

export interface AnswerItem {
  id: string;
  answer: number; // 0: 出席, 1: 不透明, 2: 欠席
}

export interface Answer {
  topicId: string;
  id: string;
  name: string;
  message: string;
  items: AnswerItem[];
}

// LocalStorage keys
const TOPICS_KEY = 'Topics';
const ANSWERS_KEY = 'Answers';

// Get topics from LocalStorage
export const getTopics = (): Topic[] => {
  const topicsJson = localStorage.getItem(TOPICS_KEY);
  if (!topicsJson) {
    return [];
  }
  try {
    const parsed = JSON.parse(topicsJson);
    return parsed.data || [];
  } catch (e) {
    console.error('Failed to parse topics from localStorage', e);
    return [];
  }
};

// Save topics to LocalStorage
export const saveTopics = (topics: Topic[]): void => {
  localStorage.setItem(TOPICS_KEY, JSON.stringify({ data: topics }));
};

// Create a new topic
export const createTopic = (title: string, message: string, items: string[]): Topic => {
  const topic: Topic = {
    id: uuidv4(),
    title,
    message,
    items: items.map(text => ({ id: uuidv4(), text })),
  };
  
  const topics = getTopics();
  topics.push(topic);
  saveTopics(topics);
  
  return topic;
};

// Get a topic by ID
export const getTopicById = (id: string): Topic | undefined => {
  const topics = getTopics();
  return topics.find(topic => topic.id === id);
};

// Get answers from LocalStorage
export const getAnswers = (): Answer[] => {
  const answersJson = localStorage.getItem(ANSWERS_KEY);
  if (!answersJson) {
    return [];
  }
  try {
    const parsed = JSON.parse(answersJson);
    return parsed.data || [];
  } catch (e) {
    console.error('Failed to parse answers from localStorage', e);
    return [];
  }
};

// Save answers to LocalStorage
export const saveAnswers = (answers: Answer[]): void => {
  localStorage.setItem(ANSWERS_KEY, JSON.stringify({ data: answers }));
};

// Create a new answer
export const createAnswer = (
  topicId: string,
  name: string,
  message: string,
  items: AnswerItem[]
): Answer => {
  const answer: Answer = {
    topicId,
    id: uuidv4(),
    name,
    message,
    items,
  };
  
  const answers = getAnswers();
  answers.push(answer);
  saveAnswers(answers);
  
  return answer;
};

// Get answers for a topic
export const getAnswersForTopic = (topicId: string): Answer[] => {
  const answers = getAnswers();
  return answers.filter(answer => answer.topicId === topicId);
};
