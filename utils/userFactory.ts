export function createUser() {
  const timestamp = Date.now();
  return {
    name: `TestUser${timestamp}`,
    email: `test${timestamp}@example.com`,
    password: 'Test1234!'
  };
}
