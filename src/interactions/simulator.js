/* =====================================================================
   SIMULATEUR D'OBJECTIONS — réponse en « machine à écrire »
   ---------------------------------------------------------------------
   1. le visiteur clique sur une objection,
   2. la réponse s'écrit lettre par lettre,
   3. puis « Technique utilisée : … » apparaît.
   Les lecteurs d'écran reçoivent la réponse complète d'un coup
   (zone aria-live), pas lettre par lettre.
   ===================================================================== */
import { prefersReducedMotion } from '../utils.js';

const SPEED_MS = 14; // délai entre 2 lettres

export function initSimulator(content) {
  const root = document.querySelector('[data-simulator]');
  if (!root) return;

  const data = content.demo.simulator.objections;
  const choices = [...root.querySelectorAll('[data-sim-choice]')];
  const el = {
    placeholder: root.querySelector('[data-sim-placeholder]'),
    exchange: root.querySelector('[data-sim-exchange]'),
    question: root.querySelector('[data-sim-question]'),
    typed: root.querySelector('[data-sim-typed]'),
    full: root.querySelector('[data-sim-full]'),
    technique: root.querySelector('[data-sim-technique]'),
    techniqueText: root.querySelector('[data-sim-technique-text]'),
  };
  let timer;
  let firstPlay = true;

  function play(index) {
    const item = data[index];
    clearInterval(timer);

    choices.forEach((c, i) => c.setAttribute('aria-pressed', String(i === index)));
    el.placeholder.hidden = true;
    el.exchange.hidden = false;
    el.question.textContent = item.label;
    el.technique.hidden = true;
    el.full.textContent = `${item.answer} ${content.demo.simulator.techniqueLabel} ${item.technique}`;
    el.techniqueText.textContent = item.technique;

    const showTechnique = () => {
      el.typed.textContent = item.answer;
      root.classList.remove('is-typing');
      el.technique.hidden = false;
    };

    if (prefersReducedMotion()) return showTechnique();

    root.classList.add('is-typing');
    el.typed.textContent = '';
    let i = 0;
    timer = setInterval(() => {
      i += 1;
      el.typed.textContent = item.answer.slice(0, i);
      if (i >= item.answer.length) {
        clearInterval(timer);
        showTechnique();
      }
    }, SPEED_MS);

    // L'avatar réagit à la première objection testée
    if (firstPlay) {
      firstPlay = false;
      document.dispatchEvent(
        new CustomEvent('avatar:say', { detail: { text: content.avatar.reactions.simulator, pose: 'shield' } }),
      );
    }
  }

  choices.forEach((btn) => btn.addEventListener('click', () => play(Number(btn.dataset.simChoice))));
}
