import { Router, Request, Response } from 'express';
import Todo from '../models/todo.model';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });

        res.status(200).json(todos);

    } catch (error) {
        console.error('GET TODOS ERROR:', error);

        res.status(500).json({
            message: 'Failed to fetch todos'
        });
    }
});

router.post('/', async (req: Request, res: Response) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Todo title is required'
            });
        }

        const todo = await Todo.create({
            title: title.trim(),
            completed: false
        });

        return res.status(201).json(todo);

    } catch (error) {
        console.error('CREATE TODO ERROR:', error);

        return res.status(500).json({
            message: 'Failed to create todo'
        });
    }
});


// PUT: Update an existing todo
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, completed } = req.body;

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            {
                title,
                completed
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                message: 'Todo not found'
            });
        }

        return res.status(200).json(updatedTodo);

    } catch (error) {
        console.error('UPDATE TODO ERROR:', error);

        return res.status(500).json({
            message: 'Failed to update todo'
        });
    }
});


import mongoose from 'mongoose';

// DELETE: Delete a todo by MongoDB ID
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid Todo ID'
      });
    }

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({
        message: 'Todo not found'
      });
    }

    return res.status(200).json({
      message: 'Todo deleted successfully',
      id: deletedTodo._id
    });

  } catch (error) {
    console.error('DELETE TODO ERROR:', error);

    return res.status(500).json({
      message: 'Failed to delete todo'
    });
  }
});



export default router;