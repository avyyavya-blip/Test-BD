document.getElementById('submitBtn').addEventListener('click', function() {
  const form = document.getElementById('quizForm');
  const questions = form.querySelectorAll('.question');
  let score = 0;
  const totalQuestions = questions.length;

  // Проходим по каждому вопросу
  questions.forEach((q, index) => {
    const checkedInput = q.querySelector('input[type="radio"]:checked');

    // Сбрасываем предыдущие подсветки
    q.querySelectorAll('label').forEach(label => {
      label.style.backgroundColor = '#fff';
      label.style.color = '#333';
      label.style.fontWeight = 'normal';
    });

    if (checkedInput) {
      const isCorrect = parseInt(checkedInput.value) === 1;

      // Подсветка правильного/неправильного ответа
      if (isCorrect) {
        checkedInput.parentElement.style.backgroundColor = '#d4edda'; // зелёный
        checkedInput.parentElement.style.color = '#155724';
      } else {
        checkedInput.parentElement.style.backgroundColor = '#f8d7da'; // красный
        checkedInput.parentElement.style.color = '#721c24';

        // также подсветить правильный вариант
        const correctLabel = q.querySelector('input[value="1"]').parentElement;
        correctLabel.style.backgroundColor = '#d4edda';
        correctLabel.style.color = '#155724';
        correctLabel.style.fontWeight = 'bold';
      }

      score += parseInt(checkedInput.value);
    } else {
      // Если не выбран вариант, подсветить правильный
      const correctLabel = q.querySelector('input[value="1"]').parentElement;
      correctLabel.style.backgroundColor = '#d4edda';
      correctLabel.style.color = '#155724';
      correctLabel.style.fontWeight = 'bold';
    }
  });

  // Переводим в 5-балльную шкалу
  let mark = 0;
  const percentage = (score / totalQuestions) * 100;
  if (percentage >= 90) mark = 5;
  else if (percentage >= 70) mark = 4;
  else if (percentage >= 50) mark = 3;
  else if (percentage >= 30) mark = 2;
  else mark = 1;

  // Выводим результат
  const resultDiv = document.getElementById('result');
  resultDiv.innerText = `Ваш результат: ${score} из ${totalQuestions} (оценка по 5-балльной шкале: ${mark})`;

  // Блокируем кнопку после проверки
  this.disabled = true;
  this.style.cursor = 'not-allowed';
});