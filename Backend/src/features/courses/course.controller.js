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

}

export async function updateCourse(req, res) {

}

export async function deleteCourse(req, res) {

}
