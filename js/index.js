const alertPlaceholder = document.getElementById('liveAlertPlaceholder')
const appendAlert = (message, type) => {
  const wrapper = document.createElement('div')
  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible" role="alert">`,
    `   <div>${message}</div>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    '</div>'
  ].join('')

  alertPlaceholder.append(wrapper)
}

const alertTrigger = document.getElementById('liveAlertBtn')
if (alertTrigger) {
  alertTrigger.addEventListener('click', () => {
    appendAlert('your message has been sent successfully!', 'success')
  })
}






const body = document.querySelector('body')
const mode_swith = document.querySelector('.mode_swith')

mode_swith.addEventListener('click', () => {
    body.classList.toggle("dark")
})
mode_swith.addEventListener('click', () => {
    const isSun = mode_swith.classList.contains('sun');

    if (isSun) {
        mode_swith.innerHTML = '<i class="fa-solid fa-moon"></i>';
        mode_swith.classList.remove('sun');
    } else {
        mode_swith.innerHTML = '<i class="fa-solid fa-sun"></i>';
        mode_swith.classList.add('sun');
    }
});
