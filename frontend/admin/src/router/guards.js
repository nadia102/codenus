const waitUntilLoaded = (guard, to, from) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(guard(to, from)), 100)
  })

export const auth = async (to, from) => {
  if (!window.app.$r.store.user_loaded) {
    return waitUntilLoaded(auth, to, from)
  }

  if (!window.app.$r.store.user.login) {
    window.app.$storage.set("url.intended", to.fullPath);
    window.app.$toast(window.app.$t("login_need"), { type: "warning" });
    return { name: "login" };
  }
  return true;
};

export const role = async (to, from) => {
  if (!window.app.$r.store.user_loaded) {
    return waitUntilLoaded(role, to, from)
  }

  if (!window.app.$r.store.user.login) {
    window.app.$storage.set("url.intended", to.fullPath);
    window.app.$toast(window.app.$t("login_need"), { type: "warning" });
    return { name: "login" };
  }

  const { permissions } = window.app.$r.store.user.info;
  if (permissions?.includes("admin") || permissions?.includes("*")) {
    return true;
  }
  window.app.$toast(window.app.$t("role_guard"), { type: "warning" });
  return false;
};

export const profile_complete = async (to, from) => {
  if (!window.app.$r.store.user_loaded) {
    return waitUntilLoaded(profile_complete, to, from)
  }

  if (!window.app.$r.store.user.login) {
    window.app.$storage.set("url.intended", to.fullPath);
    window.app.$toast(window.app.$t("login_need"), { type: "warning" });
    return { name: "login" };
  }

  const user = window.app.$r.store.user.info;
  if (user.name && user.last_name) {
    return true;
  }
  window.app.$toast(window.app.$t("complete_profile"), { type: "warning" });
  return { name: "profile" };
};

export const guest = () => {

  if (window.app.$r.store.user.login) {

    window.app.$toast(window.app.$t("already_login"));

    return { name: "base" };

  }

  return true;

};
