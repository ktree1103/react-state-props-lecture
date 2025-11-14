import { useState } from 'react';
import './App.css';
import Counter from './components/Counter';
import Button from './components/Button';
import UserCard from './components/UserCard';

/**
 * App 컴포넌트 - 메인 통합 컴포넌트
 *
 * 이 앱은 React의 State와 Props 학습을 위한 샘플입니다.
 */
function App() {
  // 사용자 목록 상태 관리
  const [users, setUsers] = useState([
    {
      id: 1,
      name: '김철수',
      role: 'Frontend Developer',
      email: 'chulsoo@example.com',
      avatar: '👨‍💻'
    },
    {
      id: 2,
      name: '이영희',
      role: 'Backend Developer',
      email: 'younghee@example.com',
      avatar: '👩‍💻'
    },
    {
      id: 3,
      name: '박민수',
      role: 'UI/UX Designer',
      email: 'minsu@example.com',
      avatar: '🎨'
    }
  ]);

  // 알림 메시지 상태
  const [notification, setNotification] = useState('');

  // 좋아요 이벤트 핸들러 (자식에서 부모로 이벤트 전달)
  const handleLike = (userId, isLiked) => {
    const user = users.find(u => u.id === userId);
    setNotification(
      isLiked
        ? `${user.name}님을 좋아합니다! ❤️`
        : `${user.name}님의 좋아요를 취소했습니다.`
    );
    // 3초 후 알림 제거
    setTimeout(() => setNotification(''), 3000);
  };

  // 사용자 삭제 이벤트 핸들러
  const handleDelete = (userId) => {
    const user = users.find(u => u.id === userId);
    if (window.confirm(`${user.name}님을 정말 삭제하시겠습니까?`)) {
      setUsers(users.filter(u => u.id !== userId));
      setNotification(`${user.name}님이 삭제되었습니다.`);
      setTimeout(() => setNotification(''), 3000);
    }
  };

  // Button 컴포넌트 예제용 핸들러
  const handleButtonClick = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 React State & Props 학습 샘플</h1>
        <p>Vite + React로 만든 학습용 프로젝트</p>
      </header>

      {/* 알림 메시지 */}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}

      <main className="app-main">
        {/* Section 1: useState 학습 */}
        <section className="section">
          <Counter />
        </section>

        {/* Section 2: Props 학습 */}
        <section className="section">
          <h2>🎯 Button 컴포넌트 (Props 학습)</h2>
          <p>같은 Button 컴포넌트를 다른 props로 재사용합니다.</p>
          <div className="button-demo">
            <Button
              text="Primary 버튼"
              color="primary"
              emoji="🔵"
              onClick={() => handleButtonClick('Primary 버튼 클릭!')}
            />
            <Button
              text="Success 버튼"
              color="success"
              emoji="✅"
              onClick={() => handleButtonClick('Success 버튼 클릭!')}
            />
            <Button
              text="Warning 버튼"
              color="warning"
              emoji="⚠️"
              onClick={() => handleButtonClick('Warning 버튼 클릭!')}
            />
            <Button
              text="비활성화된 버튼"
              color="secondary"
              emoji="🚫"
              disabled={true}
              onClick={() => handleButtonClick('이 버튼은 클릭할 수 없습니다')}
            />
          </div>
          <div className="learning-note">
            <strong>💡 학습 포인트:</strong>
            <ul>
              <li>동일한 Button 컴포넌트를 다른 props로 재사용</li>
              <li>Props를 통해 text, color, emoji, onClick, disabled 전달</li>
              <li>컴포넌트 재사용성의 이점 확인</li>
            </ul>
          </div>
        </section>

        {/* Section 3: Props + 이벤트 처리 */}
        <section className="section">
          <h2>👥 UserCard 컴포넌트 (Props + 이벤트 처리)</h2>
          <p>부모-자식 컴포넌트 간 데이터와 이벤트 전달을 학습합니다.</p>
          <div className="user-grid">
            {users.map(user => (
              <UserCard
                key={user.id}
                user={user}
                onLike={handleLike}
                onDelete={handleDelete}
              />
            ))}
          </div>
          {users.length === 0 && (
            <p className="empty-message">모든 사용자가 삭제되었습니다.</p>
          )}
          <div className="learning-note">
            <strong>💡 학습 포인트:</strong>
            <ul>
              <li>부모(App)에서 자식(UserCard)으로 user 객체와 함수를 props로 전달</li>
              <li>자식 컴포넌트에서 이벤트 발생 시 부모의 함수 호출</li>
              <li>배열 데이터를 map으로 렌더링</li>
              <li>컴포넌트 합성 (UserCard 내부에서 Button 사용)</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>📚 React State & Props 학습을 위한 샘플 프로젝트</p>
        <p>각 컴포넌트의 코드를 열어서 학습해보세요!</p>
      </footer>
    </div>
  );
}

export default App;
