document.addEventListener('DOMContentLoaded', () => {
  // 링크 버튼 섹션은 <a> 태그로 각 페이지로 바로 이동합니다.
  const linkButtons = document.querySelectorAll('.link-btn');
  linkButtons.forEach((button) => {
    button.setAttribute('data-ready', 'true');
  });
});
