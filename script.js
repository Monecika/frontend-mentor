document.addEventListener('DOMContentLoaded', () => {
  const questions = document.querySelectorAll('.question');

  questions.forEach((question) => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      const plus = question.querySelector('.fa-plus');
      const minus = question.querySelector('.fa-minus');

      question.classList.toggle('active');

      if (question.classList.contains('active')) {
        question.style.borderRadius = '10px 10px 0 0';
        answer.style.display = 'block';
        plus.style.display = 'none';
        minus.style.display = 'inline-block';
      } else {
        question.style.borderRadius = '10px';
        answer.style.display = 'none';
        plus.style.display = 'inline-block';
        minus.style.display = 'none';
      }
    });
  });
});
