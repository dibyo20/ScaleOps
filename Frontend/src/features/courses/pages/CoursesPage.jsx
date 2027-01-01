import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createCourse,
  deleteCourse,
  enrollInCourse,
  fetchCourses,
} from "../courses.slice";
import { CourseForm } from "../components/CourseForm";
import CourseList from "../components/CourseList";
import "../styles/courses.scss";

const CoursesPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, servedBy, statusMessage, error, loading } = useSelector(
    (state) => state.courses,
  );

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  async function handleCreateCourse(payload) {
    const action = await dispatch(createCourse(payload));
    return createCourse.fulfilled.match(action);
  }

  return (
    <section className="courses-page">
      <header className="courses-header">
        <h2>Courses {servedBy && <small>(served by {servedBy})</small>}</h2>
      </header>
      {user && (
        <CourseForm onCreate={handleCreateCourse} loading={loading.create} />
      )}

      {statusMessage && <p className="courses-status" role="status">{statusMessage}</p>}
      {error && <p className="courses-error" role="alert">{error}</p>}

      <CourseList
        courses={items}
        isAuthenticated={Boolean(user)}
        onEnroll={(id) => dispatch(enrollInCourse(id))}
        onDelete={(id) => dispatch(deleteCourse(id))}
      />
    </section>
  );
};

export default CoursesPage;
