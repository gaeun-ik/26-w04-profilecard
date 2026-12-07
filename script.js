document.addEventListener('DOMContentLoaded', () => {
  const contactBtn = document.getElementById('contactBtn');

  // 연락하기 버튼 클릭 이벤트 예시
  contactBtn.addEventListener('click', () => {
    // 실제 사용 시 이메일 전송 또는 모달 오픈 등의 동작으로 변경 가능합니다.
    alert('안녕하세요! hong@example.com으로 문의해 주세요.');
  });
});