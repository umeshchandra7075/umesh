/* =========================================================
   TYPING ANIMATION
   Naturally types out the birthday letter, with pauses
   after punctuation and line breaks for a human cadence.
   Exposed as window.TypingAnimation.start(elementId)
========================================================= */
(function(){

  const MESSAGE = [
    "Dear Sushma ❤️",
    "",
    "My Bujji Thalli...💗🫶🏻",
    "My Ma...🥰",
    "My Nanna...🩷",
    "My Bujjuluuu...🤌🏻",
    "",
    "Today is your special day.",
    "It's the day the world became brighter because someone wonderful was born.",
    "",
    "Your smile brings happiness.",
    "Your kindness brings comfort.",
    "Your heart makes people feel loved.",
    "You are truly one of a kind.",
    "",
    "May God bless you with",
    "❤️ Good Health",
    "🌸 Endless Happiness",
    "✨ Success",
    "💕 Peace",
    "💖 Love",
    "",
    "May every dream come true.",
    "Keep smiling.",
    "Keep shining.",
    "",
    "Happy Birthday ❤️"
  ].join("\n");

  let started = false;

  function start(elementId, onDone){
    if (started) return;
    started = true;

    const el = document.getElementById(elementId);
    if (!el) return;

    let i = 0;
    const total = MESSAGE.length;

    function typeChar(){
      if (i >= total){
        if (typeof onDone === 'function') onDone();
        return;
      }
      const ch = MESSAGE[i];
      el.textContent += ch;
      i++;

      let delay = 32; // base typing speed

      if (ch === '\n') delay = 420;              // pause on new lines
      else if ('.!?'.includes(ch)) delay = 480;   // pause after sentence end
      else if (ch === ',') delay = 220;           // slight pause on commas
      else if (ch === ' ') delay = 45;

      // small natural randomness
      delay += Math.random() * 25;

      setTimeout(typeChar, delay);
    }

    typeChar();
  }

  window.TypingAnimation = { start };
})();
