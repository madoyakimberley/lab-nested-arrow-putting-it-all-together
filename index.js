function createLoginTracker(userInfo) {
  const info = userInfo || {
    username: "user09",
    password: "password8473",
  };
  let attempts = 0;

  const login = (passwordAttempt) => {
    if (attempts >= 3) {
      return "Account locked due to too many failed login attempts";
    }

    if (passwordAttempt === info.password) {
      attempts = 0;
      return "Login successful";
    }

    attempts += 1;

    return `Attempt ${attempts}: Login failed`;
  };

  return login;
}

module.exports = {
  ...(typeof createLoginTracker !== "undefined" && { createLoginTracker }),
};
