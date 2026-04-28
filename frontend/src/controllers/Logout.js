const Logout = class {
  constructor() {
    this.run();
  }

  run() {
    localStorage.removeItem('token');
    window.location.href = '/';
  }
};

export default Logout;
