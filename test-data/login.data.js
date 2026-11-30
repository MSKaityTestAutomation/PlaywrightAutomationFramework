module.exports = {
  users: {
    standard: {
      username: 'standard_user',
      password: 'secret_sauce'
    },
    lockedOut: {
      username: 'locked_out_user',
      password: 'secret_sauce'
    },
    invalid: {
      username: 'invalid_user',
      password: 'invalid_password'
    }
  },
  errors: {
    invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
    lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required'
  }
};
