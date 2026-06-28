const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

/**
 * Task Routes
 * Base path: /api/tasks
 * All routes are protected by auth token
 */

router.use(protect); // Apply protect middleware to all routes below

// GET    /api/tasks       - Fetch all tasks (scoped to user)
// POST   /api/tasks       - Create a new task
router.route('/').get(getAllTasks).post(createTask);

// PUT    /api/tasks/:id   - Update a task by ID
// DELETE /api/tasks/:id   - Delete a task by ID
router.route('/:id').put(updateTask).delete(deleteTask);

module.exports = router;
