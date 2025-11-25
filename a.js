function toggleEmoji(element) {
  let emoji = element.querySelector('.emoji');
  if (emoji) {
    emoji.remove();
  } else {
    let emojiElem = document.createElement('span');
    emojiElem.classList.add('emoji');
    emojiElem.textContent = '😊🎉💖🎵🍿🎉✨👨'; 
    element.appendChild(emojiElem);
  }
}
