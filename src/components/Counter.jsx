import { useState } from 'react';

/**
 * Counter 컴포넌트 - useState 학습용
 *
 * 학습 포인트:
 * 1. useState를 사용한 상태 관리
 * 2. 이벤트 핸들러에서 상태 업데이트
 * 3. 조건부 렌더링 (카운트에 따른 메시지 변경)
 */
function Counter() {
  // useState Hook: [현재 상태값, 상태 업데이트 함수] = useState(초기값)
  const [count, setCount] = useState(0);

  // 증가 함수
  const increment = () => {
    setCount(count + 1);
  };

  // 감소 함수
  const decrement = () => {
    setCount(count - 1);
  };

  // 리셋 함수
  const reset = () => {
    setCount(0);
  };

  // 조건부 메시지
  const getMessage = () => {
    if (count > 10) return '🔥 대단해요!';
    if (count > 5) return '👍 잘하고 있어요!';
    if (count < 0) return '⚠️ 음수입니다!';
    return '✨ 카운터를 조작해보세요!';
  };

  return (
    <div className="counter-container">
      <h2>📊 Counter 컴포넌트 (useState 학습)</h2>
      <div className="counter-display">
        <h1>{count}</h1>
        <p className="message">{getMessage()}</p>
      </div>
      <div className="button-group">
        <button onClick={decrement} className="btn btn-secondary">
          - 감소
        </button>
        <button onClick={reset} className="btn btn-neutral">
          🔄 리셋
        </button>
        <button onClick={increment} className="btn btn-primary">
          + 증가
        </button>
      </div>
      <div className="learning-note">
        <strong>💡 학습 포인트:</strong>
        <ul>
          <li>useState로 count 상태를 관리합니다</li>
          <li>setCount 함수로 상태를 업데이트합니다</li>
          <li>상태가 변경되면 컴포넌트가 자동으로 리렌더링됩니다</li>
        </ul>
      </div>
    </div>
  );
}

export default Counter;
