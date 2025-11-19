// User service for managing user operations
// Team convention: Using async/await with explicit error handling

class UserService {
  constructor(database) {
    this.db = database;
  }

  /**
   * Retrieves a user by ID
   * @param {string} userId - The user identifier
   * @returns {Promise<Object>} User object
   * @throws {Error} If user not found
   */
  async getUserById(userId) {
    try {
      const user = await this.db.users.findOne({ id: userId });
      
      if (!user) {
        throw new Error(`User with ID ${userId} not found`);
      }
      
      return user;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  }

  /**
   * Creates a new user
   * @param {Object} userData - User data
   * @returns {Promise<Object>} Created user
   */
  async createUser(userData) {
    try {
      const newUser = await this.db.users.create(userData);
      return newUser;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }
}

module.exports = UserService;
