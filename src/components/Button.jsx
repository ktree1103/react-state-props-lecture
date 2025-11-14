/**
 * Button 컴포넌트 - Props 전달 학습용
 *
 * 학습 포인트:
 * 1. Props를 통해 부모로부터 데이터 받기
 * 2. Props로 이벤트 핸들러 전달하기
 * 3. Props의 기본값 설정
 * 4. 재사용 가능한 컴포넌트 만들기
 */
function Button({
  text = 'Click Me', // 기본값: 'Click Me'
  color = 'primary', // 기본값: 'primary'
  onClick,           // 클릭 이벤트 핸들러
  disabled = false,  // 기본값: false
  emoji              // 선택적 이모지
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${color}`}
    >
      {emoji && <span>{emoji} </span>}
      {text}
    </button>
  );
}

export default Button;
