// Order service for managing order operations
// Team convention: Using async/await with explicit error handling

class OrderService {
  constructor(database) {
    this.db = database;
  }

  /**
   * Retrieves an order by ID
   * @param {string} orderId - The order identifier
   * @returns {Promise<Object>} Order object
   * @throws {Error} If order not found
   */
  async getOrderById(orderId) {
    try {
      const order = await this.db.orders.findOne({ id: orderId });
      
      if (!order) {
        throw new Error(`Order with ID ${orderId} not found`);
      }
      
      return order;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  }

  /**
   * Creates a new order
   * @param {Object} orderData - Order data
   * @returns {Promise<Object>} Created order
   */
  async createOrder(orderData) {
    try {
      const newOrder = await this.db.orders.create(orderData);
      return newOrder;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  /**
   * Updates an existing order
   * @param {string} orderId - The order identifier
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object>} Updated order
   */
  async updateOrder(orderId, updates) {
    try {
      const updatedOrder = await this.db.orders.update({ id: orderId }, updates);
      
      if (!updatedOrder) {
        throw new Error(`Order with ID ${orderId} not found`);
      }
      
      return updatedOrder;
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  }
}

module.exports = OrderService;
