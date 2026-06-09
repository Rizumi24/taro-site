// получаем все карточки
const cards = document.querySelectorAll('.card-step');
let activeIndex = 0;

function cycleCards() {
  // убираем активность со всех
  cards.forEach(card => {
    card.classList.remove('active');
    card.classList.add('dim');
    card.style.transition = 'transform 0.4s ease, filter 0.4s ease, opacity 0.4s ease';
  });

  // делаем активной текущую карту
  const currentCard = cards[activeIndex];
  currentCard.classList.add('active');
  currentCard.classList.remove('dim');

  // переходим к следующей карте циклично
  activeIndex = (activeIndex + 1) % cards.length;
}

// запускаем цикл каждые 2 секунды
setInterval(cycleCards, 2000);

// сразу активируем первую карту при загрузке
cycleCards();