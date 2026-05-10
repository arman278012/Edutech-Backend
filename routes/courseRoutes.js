const express = require("express")

const router = express.Router()

const {
    createCourse,
    getCourses,
    getCourseById,
    getCategories,
} = require("../controllers/courseController")

// CREATE COURSE
router.post("/", createCourse)

// GET ALL COURSES
router.get("/", getCourses)

// GET CATEGORIES
router.get("/categories", getCategories)

// GET SINGLE COURSE
router.get("/:id", getCourseById)

module.exports = router