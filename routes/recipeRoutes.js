const express = require('express');
const router = express.Router();
const {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
} = require('../controllers/recipeController');

router.get('/',       getAllRecipes);
router.get('/:id',    getRecipeById);
router.post('/',      createRecipe);
router.patch('/:id',  updateRecipe);
router.delete('/:id', deleteRecipe);

module.exports = router;