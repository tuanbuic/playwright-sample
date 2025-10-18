export const UserFactory = {
  randomUser: () => ({
    username: `user_${Date.now()}`,
    password: 'Pass123!'
  })
};
