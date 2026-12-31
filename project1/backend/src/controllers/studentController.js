import pool from "../config/database.js";

// GET ALL STUDENTS
export const getStudents = async (req, res, next) => {
    try {
        const result = await pool.query(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        next(error);
    }
};


// GET STUDENT BY ID
export const getStudentById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM students WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};


// CREATE STUDENT
export const createStudent = async (req, res, next) => {
    try {
        const { name, email, course } = req.body;

        if (
            typeof name !== "string" || !name.trim() ||
            typeof email !== "string" || !email.trim() ||
            typeof course !== "string" || !course.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and course are required"
            });
        }

        const result = await pool.query(
            `INSERT INTO students (name, email, course)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [name.trim(), email.trim(), course.trim()]
        );

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE STUDENT
export const updateStudent = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, email, course } = req.body;

        if (
            typeof name !== "string" || !name.trim() ||
            typeof email !== "string" || !email.trim() ||
            typeof course !== "string" || !course.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and course are required"
            });
        }

        const result = await pool.query(
            `UPDATE students
             SET name = $1, email = $2, course = $3
             WHERE id = $4
             RETURNING *`,
            [name.trim(), email.trim(), course.trim(), id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};


// DELETE STUDENT
export const deleteStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM students WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            data: result.rows[0]
        });

    } catch (error) {
        next(error);
    }
};