import { Link } from "react-router-dom";

const CourseList = ({ courses, isAuthenticated, onEnroll, onDelete }) => {
  return (
    <ul className="course-list">
      {courses.map((course) => (
        <li className="course-list-item" key={course._id}>
          <Link className="course-list-link" to={`/courses/${course._id}`}>
            <strong>{course.title}</strong>
          </Link>
          <span className="course-list-desc">{course.description}</span>
          {isAuthenticated && (
            <div className="course-list-actions">
              <button className="course-enroll-btn" type="button" onClick={() => onEnroll(course._id)}>
                Enroll
              </button>
              <button className="course-delete-btn" type="button" onClick={() => onDelete(course._id)}>
                Delete
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};

export default CourseList;
