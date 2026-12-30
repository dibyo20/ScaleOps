import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/auth.slice'
import coursesReducer from '../features/course/course.slice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        courses: coursesReducer,
    }
})