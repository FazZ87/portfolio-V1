/* =====================================================================
   AVATAR CHAT — ton avatar dans une bulle façon « live chat »
   ---------------------------------------------------------------------
   En bas à droite de l'écran. À chaque nouvelle étape du pipeline,
   il « écrit » (3 petits points) puis envoie un message, et change
   d'accessoire. Textes : content.js → pipeline[].avatar et avatar.
   Interactions : src/interactions/avatarChat.js
   ===================================================================== */
import { escapeHtml } from '../utils.js';
import { icons } from './icons.js';
import { renderAvatar } from './avatar.js';

export function renderAvatarChat(content) {
  const { avatar, pipeline } = content;
  const first = pipeline[0];
  return `
  <aside class="avatar-chat" data-avatar-chat aria-label="${escapeHtml(avatar.name)}">
    <div class="avatar-chat__bubble" id="avatar-bubble" data-avatar-bubble>
      <div class="avatar-chat__head">
        <p class="avatar-chat__who"><strong>${escapeHtml(avatar.name)}</strong><span class="dot" aria-hidden="true"></span></p>
        <p class="avatar-chat__status">${escapeHtml(avatar.status)}</p>
        <button class="avatar-chat__close" type="button" data-avatar-close aria-label="${escapeHtml(avatar.closeLabel)}">
          ${icons.close}
        </button>
      </div>
      <p class="avatar-chat__typing" data-avatar-typing>
        <span class="visually-hidden">${escapeHtml(avatar.typingLabel)}</span>
        <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
      </p>
      <p class="avatar-chat__msg" role="status" data-avatar-msg>${escapeHtml(first.avatar.says)}</p>
    </div>

    <button class="avatar-chat__toggle" type="button" data-avatar-toggle aria-expanded="true"
      aria-controls="avatar-bubble" aria-label="${escapeHtml(avatar.openLabel)}">
      ${renderAvatar(first.avatar.pose)}
      <span class="avatar-chat__unread" aria-hidden="true"></span>
    </button>
  </aside>`;
}
