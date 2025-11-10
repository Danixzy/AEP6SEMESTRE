const express = require('express');

const {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const {
  projectIdParamValidation,
  createProjectValidation,
  updateProjectValidation,
} = require('../validators/projectValidators');

const router = express.Router();

router.use(authMiddleware);

router.get('/', getProjects);
router.post('/', createProjectValidation, validationMiddleware, createProject);
router.get('/:id', projectIdParamValidation, validationMiddleware, getProjectById);
router.put(
  '/:id',
  [...projectIdParamValidation, ...updateProjectValidation],
  validationMiddleware,
  updateProject
);
router.delete('/:id', projectIdParamValidation, validationMiddleware, deleteProject);

module.exports = router;
