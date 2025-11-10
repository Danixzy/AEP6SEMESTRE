const Project = require('../models/Project');
const Task = require('../models/Task');
const DEFAULT_COLUMNS = Project.DEFAULT_COLUMNS || ['To Do', 'Doing', 'Done'];

const findProjectForUser = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    return null;
  }

  if (project.owner.toString() !== userId.toString()) {
    return 'forbidden';
  }

  return project;
};

const getProjects = async (req, res) => {
  const projects = await Project.find({ owner: req.user._id })
    .sort({ createdAt: -1 })
    .lean();

  res.status(200).json(projects);
};

const createProject = async (req, res) => {
  const { name, description, columns } = req.body;
  const normalizedColumns = Array.isArray(columns) && columns.length > 0 ? columns : DEFAULT_COLUMNS;

  const project = await Project.create({
    name,
    description,
    owner: req.user._id,
    columns: normalizedColumns,
  });

  res.status(201).json(project);
};

const getProjectById = async (req, res) => {
  const project = await findProjectForUser(req.params.id, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project === 'forbidden') {
    res.status(403);
    throw new Error('You do not have access to this project');
  }

  res.status(200).json(project);
};

const updateProject = async (req, res) => {
  const project = await findProjectForUser(req.params.id, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project === 'forbidden') {
    res.status(403);
    throw new Error('You do not have access to this project');
  }

  const { name, description, columns } = req.body;

  if (name !== undefined) {
    project.name = name;
  }
  if (description !== undefined) {
    project.description = description;
  }
  if (Array.isArray(columns) && columns.length > 0) {
    project.columns = columns;
  }

  await project.save();

  res.status(200).json(project);
};

const deleteProject = async (req, res) => {
  const project = await findProjectForUser(req.params.id, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (project === 'forbidden') {
    res.status(403);
    throw new Error('You do not have access to this project');
  }

  await Task.deleteMany({ project: project._id });
  await project.deleteOne();

  res.status(200).json({ message: 'Project deleted successfully' });
};

module.exports = {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
};
