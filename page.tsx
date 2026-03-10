"use client"; // 이 줄이 있어야 버튼이 작동합니다!
import { useState } from 'react';

export default function Home() {
  // 실제로는 데이터를 불러와야 하지만, 우선 동작을 위해 리스트를 직접 넣었어요
  const quizData = [
    { id: 0, unit: "1", question: "사회 문제의 정의는?", answer: "공감" },
    { id: 1, unit: "2", question: "민주주의란?", answer: "주인" }
  ];

  // 사용자의 정답 입력을 저장하는 곳
  const [userAnswers, setUserAnswers] = useState<string[]>([]);

  // 채점 버튼 함수
  const checkAnswer = (index: number, correctAnswer: string) => {
    if (userAnswers[index] === correctAnswer) {
      alert("정답입니다! 🎉");
    } else {
      alert(`틀렸어요. 정답은: ${correctAnswer}`);
    }
  };

  return (
    <main style={{ padding: '40px' }}>
      <h1>🎓 나만의 사회 공부 앱</h1>
      {quizData.map((item, index) => (
        <div key={index} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
          <p><strong>[{item.unit}단원]</strong> {item.question}</p>
          <input 
            type="text" 
            placeholder="정답 입력" 
            onChange={(e) => {
              const newAnswers = [...userAnswers];
              newAnswers[index] = e.target.value;
              setUserAnswers(newAnswers);
            }}
          />
          <button onClick={() => checkAnswer(index, item.answer)} style={{ marginLeft: '10px' }}>
            채점하기
          </button>
        </div>
      ))}
    </main>
  );
}
