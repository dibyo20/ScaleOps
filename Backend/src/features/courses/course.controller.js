import { Course } from "./course.model.js";

export async function listCourses(req, res) {

}

export async function getCourse(req, res) {
    const course = await Course.findById(req.params.id);
    res.json({
        message: "Course fetched successfully",
        course: {
            title: course.title,
            description: course.description,
            level: course.level,
            instructor: course.instructor,
        }
    });
}

export async function createCourse(req, res) {
    try {
        const { title, description, level, instructor } = req.body;
        if (!title?.trim() || !description?.trim() || !level?.trim() || !instructor?.trim()) {
            res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const newCourse = await Course.create({
            title: title.trim(),
            description: description.trim(),
            level: level.trim(),
            instructor
        });

        return res.status(201).json({
            message: "Course created successfully",
            newCourse: {
                id: newCourse._id,
                title: newCourse.title,
                description: newCourse.description,
                level: newCourse.level,
                instructor: newCourse.instructor
            }
        });
    } catch (error) {
        next(error);
    }

}

export async function updateCourse(req, res) {

}

export async function deleteCourse(req, res) {

}
