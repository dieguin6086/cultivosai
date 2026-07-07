(() => {
  const installButton = document.getElementById('installButton');
  const shareButton = document.getElementById('shareButton');
  const runButtons = document.querySelectorAll('#runButton, #predictButton');
  const saveUserButton = document.getElementById('saveUserButton');
  const loginButton = document.getElementById('loginButton');
  const logoutButton = document.getElementById('logoutButton');
  const userNameInput = document.getElementById('userName');
  const userEmailInput = document.getElementById('userEmail');
  const currentUserName = document.getElementById('currentUserName');
  const modelScore = document.getElementById('modelScore');
  const storageKey = 'cultivosai-user';

  const unregisterServiceWorkers = async () => {
    if (!('serviceWorker' in navigator)) {
      return;
    }

    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    } catch (error) {
      console.warn('No se pudieron desregistrar los service workers', error);
    }
  };

  const updateUserUi = (user) => {
    if (currentUserName) {
      currentUserName.textContent = user ? user.name : 'Invitado';
    }
  };

  const restoreUser = () => {
    const storedUser = localStorage.getItem(storageKey);
    if (!storedUser) {
      updateUserUi(null);
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      if (userNameInput) userNameInput.value = parsedUser.name || '';
      if (userEmailInput) userEmailInput.value = parsedUser.email || '';
      updateUserUi(parsedUser);
    } catch (error) {
      console.warn('No se pudo leer el usuario guardado', error);
      localStorage.removeItem(storageKey);
      updateUserUi(null);
    }
  };

  const saveUser = () => {
    const name = userNameInput?.value.trim() || 'Invitado';
    const email = userEmailInput?.value.trim() || '';
    const user = { name, email };
    localStorage.setItem(storageKey, JSON.stringify(user));
    updateUserUi(user);
  };

  const logoutUser = () => {
    localStorage.removeItem(storageKey);
    if (userNameInput) userNameInput.value = '';
    if (userEmailInput) userEmailInput.value = '';
    updateUserUi(null);
  };

  const disableServiceWorker = async () => {
    try {
      await unregisterServiceWorkers();
    } catch (error) {
      console.warn('No se pudo deshabilitar el service worker', error);
    }
  };

  installButton?.addEventListener('click', () => {
    installButton.textContent = 'Disponible en navegador';
  });

  shareButton?.addEventListener('click', async () => {
    if (navigator.share) {
      await navigator.share({ title: 'CultivosAI', text: 'Explora CultivosAI', url: window.location.href });
    }
  });

  runButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (modelScore) {
        modelScore.textContent = '94%';
      }
    });
  });

  saveUserButton?.addEventListener('click', saveUser);
  loginButton?.addEventListener('click', saveUser);
  logoutButton?.addEventListener('click', logoutUser);

  restoreUser();
  disableServiceWorker();
})();