import { useState } from 'react';
import Button from './Button';

/**
 * UserCard 컴포넌트 - Props 전달 + 이벤트 처리 학습용
 *
 * 학습 포인트:
 * 1. 객체 형태의 Props 받기
 * 2. 자식 컴포넌트에서 부모로 이벤트 전달
 * 3. 내부 상태(좋아요)와 Props 조합
 * 4. 컴포넌트 합성 (Button 컴포넌트 재사용)
 */
function UserCard({ user, onLike, onDelete }) {
  const [isLiked, setIsLiked] = useState(false);

  // 좋아요 토글 함수
  const handleLike = () => {
    setIsLiked(!isLiked);
    // 부모 컴포넌트로 이벤트 전달
    if (onLike) {
      onLike(user.id, !isLiked);
    }
  };

  // 삭제 함수 - 부모로 이벤트 전달
  const handleDelete = () => {
    if (onDelete) {
      onDelete(user.id);
    }
  };

  return (
    <div className={`user-card ${isLiked ? 'liked' : ''}`}>
      <div className="user-avatar">
        {user.avatar || '👤'}
      </div>
      <div className="user-info">
        <h3>{user.name}</h3>
        <p>{user.role}</p>
        <p className="user-email">{user.email}</p>
      </div>
      <div className="user-actions">
        <Button
          text={isLiked ? '좋아요 취소' : '좋아요'}
          emoji={isLiked ? '❤️' : '🤍'}
          color={isLiked ? 'primary' : 'secondary'}
          onClick={handleLike}
        />
        <Button
          text="삭제"
          emoji="🗑️"
          color="danger"
          onClick={handleDelete}
        />
      </div>
    </div>
  );
}

export default UserCard;
