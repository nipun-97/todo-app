import { TodoModel, type Todo } from '../models/todoModel';

export interface CreateTodoDTO {
  title: string;
  description?: string;
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string;
}

export class TodoRepository {
  static findAll(): Promise<Todo[]> {
    return TodoModel.find().sort({ createdAt: -1 }).lean<Todo[]>();
  }

  static async create(payload: CreateTodoDTO): Promise<Todo> {
    const todo = new TodoModel({
      title: payload.title,
      description: payload.description,
    });
    await todo.save();
    return todo.toObject();
  }

  static update(id: string, payload: UpdateTodoDTO): Promise<Todo | null> {
    return TodoModel.findByIdAndUpdate(
      id,
      {
        $set: {
          ...(payload.title !== undefined ? { title: payload.title } : {}),
          ...(payload.description !== undefined ? {
            description: payload.description,
          } : {}),
        },
      },
      { new: true }
    ).lean<Todo | null>();
  }

  static async toggleDone(id: string): Promise<Todo | null> {
    const todo = await TodoModel.findById(id);
    if (!todo) {
      return null;
    }

    todo.done = !todo.done;
    await todo.save();
    return todo.toObject();
  }

  static delete(id: string): Promise<Todo | null> {
    return TodoModel.findByIdAndDelete(id).lean<Todo | null>();
  }
}

