import { API_URL } from './config.js';
import { loadJson } from './utils/fetch.js';
import { showMessage } from './utils/messages.js';
import { renderPolls } from './utils/polls.js';

function hideLoader() {
  document.querySelector('#loader-fetch').setAttribute('hidden', true);
}

function showLoader() {
  document.querySelector('#loader-fetch').removeAttribute('hidden');
}

async function loadPolls() {
  showLoader();
  try {
    const polls = await loadJson(API_URL + '/api/polls');
    return polls;
  } catch (e) {
    showMessage('#message-error');
    return [];
  } finally {
    hideLoader();
  }
}

const polls = await loadPolls();
renderPolls(polls);