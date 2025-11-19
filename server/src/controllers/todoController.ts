import type { Request, Response } from 'express';
import {
  TodoRepository,
  type CreateTodoDTO,
  type UpdateTodoDTO,
} from '../repositories/todoRepository';

export const getTodos = async (_req: Request, res: Response) => {
  try {
    const todos = await TodoRepository.findAll();
    res.json(todos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createTodo = async (req: Request, res: Response) => {
  try {
    const payload = req.body as CreateTodoDTO;
    if (!payload?.title?.trim()) {
      res.status(400).json({ message: 'Title is required' });
      return;
    }

    const todo = await TodoRepository.create({
      title: payload.title.trim(),
      description: payload.description?.trim(),
    });

    res.status(201).json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const payload = req.body as UpdateTodoDTO;

    if (
      payload.title === undefined &&
      payload.description === undefined
    ) {
      res.status(400).json({
        message: 'Provide title or description to update',
      });
      return;
    }

    const updated = await TodoRepository.update(id, {
      title: payload.title?.trim(),
      description: payload.description?.trim(),
    });

    if (!updated) {
      res.status(404).json({ message: 'Todo not found' });
      return;
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const toggleTodoDone = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await TodoRepository.toggleDone(id);

    if (!updated) {
      res.status(404).json({ message: 'Todo not found' });
      return;
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await TodoRepository.delete(id);

    if (!deleted) {
      res.status(404).json({ message: 'Todo not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

