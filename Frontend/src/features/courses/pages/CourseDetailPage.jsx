import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { enrollInCourse, fetchCourseById } from "../courses.slice";
import "../styles/courses.scss";

const CourseDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { selected, servedBy, statusMessage } = useSelector(
    (state) => state.courses,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchCourseById(id));
    }
  }, [id, dispatch]);

  if (!selected) {
    return (
      <section className="course-detail-page">
        <div className="course-detail-card">
          <p>Loading course details...</p>
          <Link className="course-detail-back" to="/courses">Back to Courses</Link>
        </div>
      </section>
    );
  }
  return (
    <section className="course-detail-page">
      <div className="course-detail-card">
        <h2>{selected.title}</h2>
        <p>{selected.description}</p>
        <p className="course-detail-meta">
          <span>Level: <code>{selected.level}</code></span>
          <span>Instructor: {selected.instructor}</span>
        </p>
        {servedBy && (
          <p>
            Served by Instance: <code>{servedBy}</code>
          </p>
        )}
        {user && (
          <button
            className="course-detail-enroll-btn"
            type="button"
            onClick={() => dispatch(enrollInCourse(selected._id))}
          >
            Enroll Now
          </button>
        )}
        {statusMessage && <p className="courses-status">{statusMessage}</p>}
        <p>
          <Link className="course-detail-back" to="/courses">Back to Courses</Link>
        </p>
      </div>
    </section>
  );
};

export default CourseDetailPage;
