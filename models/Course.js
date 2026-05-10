const mongoose = require("mongoose")

const courseSchema = new mongoose.Schema(
    {
        title: String,

        instructor: String,

        category: String,

        level: String,

        duration: String,

        rating: Number,

        students: Number,

        price: Number,

        thumbnail: String,

        description: String,

        tags: [String],

        syllabus: [String],
    },
    {
        timestamps: true,
    }
)

module.exports = mongoose.model("Course", courseSchema)