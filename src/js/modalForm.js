document.addEventListener('DOMContentLoaded', function() {
  // Находим все элементы формы
  const nameInput = document.querySelector('input[name="name"]');
  const phoneInput = document.querySelector('input[name="phone"]');
  const courseSelect = document.querySelector('select[name="course"]');
  const submitButton = document.querySelector('.form__submit');
  const form = document.querySelector('.modal__form');
  
  // Функция проверки заполненности всех полей
  function checkFormValidity() {
    if (!submitButton) return;
    
    const isNameValid = nameInput && nameInput.value.trim().length >= 2;
    const isPhoneValid = phoneInput && phoneInput.value.replace(/\D/g, '').length >= 11;
    const isCourseSelected = courseSelect && courseSelect.value && courseSelect.value !== '';
    
    // Включаем/выключаем кнопку
    submitButton.disabled = !(isNameValid && isPhoneValid && isCourseSelected);
    
    // Меняем стили кнопки в зависимости от состояния
    if (submitButton.disabled) {
      submitButton.style.opacity = '0.6';
      submitButton.style.cursor = 'not-allowed';
      submitButton.title = 'Заполните все поля формы';
    } else {
      submitButton.style.opacity = '1';
      submitButton.style.cursor = 'pointer';
      submitButton.title = 'Отправить форму';
    }
  }
  
  // Ограничение для поля имени
  if (nameInput) {
    nameInput.addEventListener('input', function(e) {
      this.value = this.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s\-]/g, '');
      checkFormValidity(); // Проверяем форму после ввода
    });
    
    nameInput.addEventListener('paste', function(e) {
      e.preventDefault();
      const pastedText = (e.clipboardData || window.clipboardData).getData('text');
      this.value = pastedText.replace(/[^a-zA-Zа-яА-ЯёЁ\s\-]/g, '');
      checkFormValidity(); // Проверяем форму после вставки
    });
    
    nameInput.addEventListener('blur', checkFormValidity); // Проверяем при потере фокуса
  }
  
  // Ограничение для поля телефона
  if (phoneInput) {
    phoneInput.placeholder = "+7 (___) ___-__-__";
    
    phoneInput.addEventListener('input', function(e) {
      let value = this.value.replace(/[^\d+()\-]/g, '');
      
      if (value.length > 0) {
        if (!value.startsWith('+7') && !value.startsWith('7') && !value.startsWith('8')) {
          value = '+7' + value;
        }
        
        let formattedValue = '';
        let digits = value.replace(/\D/g, '');
        
        if (digits.length > 0) {
          formattedValue = '+7';
          
          if (digits.length > 1) {
            formattedValue += ' (' + digits.substring(1, 4);
          }
          if (digits.length >= 4) {
            formattedValue += ') ' + digits.substring(4, 7);
          }
          if (digits.length >= 7) {
            formattedValue += '-' + digits.substring(7, 9);
          }
          if (digits.length >= 9) {
            formattedValue += '-' + digits.substring(9, 11);
          }
        }
        
        this.value = formattedValue;
      }
      
      checkFormValidity(); // Проверяем форму после ввода
    });
    
    phoneInput.addEventListener('paste', function(e) {
      e.preventDefault();
      const pastedText = (e.clipboardData || window.clipboardData).getData('text');
      let digits = pastedText.replace(/\D/g, '');
      
      if (digits.length > 0) {
        this.value = '+7 (' + digits.substring(1, 4) + ') ' + digits.substring(4, 7) + 
                     '-' + digits.substring(7, 9) + '-' + digits.substring(9, 11);
      }
      
      checkFormValidity(); // Проверяем форму после вставки
    });
    
    phoneInput.addEventListener('blur', checkFormValidity); // Проверяем при потере фокуса
    phoneInput.maxLength = 18;
  }
  
  // Отслеживаем изменение выбора направления
  if (courseSelect) {
    courseSelect.addEventListener('change', checkFormValidity);
  }
  
  // Инициализируем состояние кнопки при загрузке
  checkFormValidity();
  
  // Валидация при отправке формы
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Дополнительная проверка перед отправкой
      const isNameValid = nameInput && nameInput.value.trim().length >= 2;
      const isPhoneValid = phoneInput && phoneInput.value.replace(/\D/g, '').length >= 11;
      const isCourseSelected = courseSelect && courseSelect.value && courseSelect.value !== '';
      
      if (!isNameValid) {
        alert('Пожалуйста, введите корректное имя (минимум 2 символа)');
        nameInput.focus();
        return;
      }
      
      if (!isPhoneValid) {
        alert('Пожалуйста, введите корректный номер телефона (11 цифр)');
        phoneInput.focus();
        return;
      }
      
      if (!isCourseSelected) {
        alert('Пожалуйста, выберите направление');
        courseSelect.focus();
        return;
      }
      
      // Если все проверки пройдены
      alert('Форма успешно отправлена!');
      
      // Можно добавить отправку данных на сервер
      // Пример с fetch:
      
      const formData = new FormData(form);
      fetch('/submit-form', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        alert('Форма успешно отправлена!');
        form.reset();
        checkFormValidity(); // Сбрасываем состояние кнопки
      })
      .catch(error => {
        alert('Ошибка при отправке формы');
      });
      
      
      // Или просто сбросить форму:
      form.reset();
      checkFormValidity(); // Обновляем состояние кнопки
    });
  }
});