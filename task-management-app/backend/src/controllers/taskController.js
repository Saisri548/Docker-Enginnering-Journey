import pool from "../config/db.js";

// GET ALL TASKS
export const getTasks = async (req, res, next) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks ORDER BY created_at DESC"
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            tasks: result.rows
        });
    } catch (error) {
        next(error);
    }
};

// GET TASK BY ID
export const getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM tasks WHERE id = $1",
            [id]
        );

        if (!result.rows.length) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            task: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
};

// CREATE TASK
export const createTask = async (req, res, next) => {
    try {
        const { title, description, priority, due_date } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Valid task title is required"
            });
        }

        if (title.trim().length > 150) {
            return res.status(400).json({
                success: false,
                message: "Title cannot exceed 150 characters"
            });
        }

        const validPriorities = ["low", "medium", "high"];

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        const result = await pool.query(
            `INSERT INTO tasks
            (title, description, priority, due_date)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [
                title.trim(),
                description || null,
                priority || "medium",
                due_date || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE TASK
export const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "due_date"
        ];

        const updates = Object.entries(req.body)
            .filter(([key]) => allowedFields.includes(key));

        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid update fields provided"
            });
        }

        const validStatuses = [
            "pending",
            "in_progress",
            "completed"
        ];

        const validPriorities = ["low", "medium", "high"];

        for (const [key, value] of updates) {
            if (key === "title" &&
                (typeof value !== "string" ||
                 !value.trim() ||
                 value.trim().length > 150)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid task title"
                });
            }

            if (key === "status" && !validStatuses.includes(value)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid task status"
                });
            }

            if (key === "priority" && !validPriorities.includes(value)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid task priority"
                });
            }
        }

        const values = updates.map(([key, value]) =>
            key === "title" ? value.trim() : value
        );

        const setClause = updates
            .map(([key], index) => `${key} = $${index + 1}`)
            .join(", ");

        values.push(id);

        const result = await pool.query(
            `UPDATE tasks
             SET ${setClause},
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $${values.length}
             RETURNING *`,
            values
        );

        if (!result.rows.length) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
};

// DELETE TASK
export const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM tasks WHERE id = $1 RETURNING id",
            [id]
        );

        if (!result.rows.length) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};