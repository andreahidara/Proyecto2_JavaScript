// 1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el
// evento click que ejecute un console log con la información del evento del click
const btnToClick = document.getElementById('btnToClick');
btnToClick.addEventListener('click', (event) => {
  console.log('Evento click en el botón:', event);
});

// 1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
const focusInput = document.querySelector('.focus');
focusInput.addEventListener('focus', (event) => {
  console.log('Valor actual en focus:', event.target.value);
});

// 1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
const valueInput = document.querySelector('.value');
valueInput.addEventListener('input', (event) => {
  console.log('Valor del input (cambiando):', event.target.value);
});
