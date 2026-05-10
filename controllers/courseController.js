const Course = require("../models/Course")

// CREATE COURSE
exports.createCourse = async (req, res) => {
    try {
        const newCourse = await Course.create(req.body)

        res.status(201).json({
            success: true,
            message: "Course created successfully",
            course: newCourse,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

// GET ALL COURSES
exports.getCourses = async (req, res) => {
    try {
        const {
            search = "",
            category = "",
            sort = "",
            page = 1,
            limit = 8,
        } = req.query

        const query = {}

        // SEARCH
        if (search) {
            query.title = {
                $regex: search,
                $options: "i",
            }
        }

        // CATEGORY
        if (category) {
            query.category = category
        }

        let coursesQuery = Course.find(query)

        // SORTING
        if (sort === "rating") {
            coursesQuery = coursesQuery.sort({
                rating: -1,
            })
        }

        if (sort === "priceLow") {
            coursesQuery = coursesQuery.sort({
                price: 1,
            })
        }

        if (sort === "priceHigh") {
            coursesQuery = coursesQuery.sort({
                price: -1,
            })
        }

        // PAGINATION
        const skip = (page - 1) * limit

        coursesQuery = coursesQuery
            .skip(skip)
            .limit(Number(limit))

        const courses = await coursesQuery

        const total = await Course.countDocuments(query)

        res.status(200).json({
            total,
            page: Number(page),
            limit: Number(limit),
            courses,
        })
    } catch (error) {
        res.status(500).json({
            message: error.message,
        })
    }
}

// GET SINGLE COURSE
exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(
            req.params.id
        )

        if (!course) {
            return res.status(404).json({
                message: "Course not found",
            })
        }

        res.status(200).json(course)
    } catch (error) {
        res.status(500).json({
            message: error.message,
        })
    }
}

// GET CATEGORIES
exports.getCategories = async (req, res) => {
    try {
        const categories = await Course.distinct(
            "category"
        )

        res.status(200).json(categories)
    } catch (error) {
        res.status(500).json({
            message: error.message,
        })
    }
}