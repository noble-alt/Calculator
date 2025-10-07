let input = document.getElementsByClassName('cal_input')[0];
let btns = document.getElementsByTagName('button');

Array.from(btns).forEach(btn => {
  btn.addEventListener('click', () => {
    let value = btn.textContent;

    if (value === 'DEL') {
      // remove last character
      input.value = input.value.slice(0, -1);
    } else if (value === '=') {
      try {
        // Replace × and ÷ with * and / before evaluation
        let expression = input.value.replace(/×/g, '*').replace(/÷/g, '/');
        input.value = eval(expression); // ⚠️ simple but not safe for real apps
      } catch {
        input.value = 'Error';
      }
    } else {
      // append button value
      input.value += value;
    }
  });
});

