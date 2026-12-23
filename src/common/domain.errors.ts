export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}
export class TaskNotFoundError extends DomainError {
  constructor(taskId: string) {
    super(`Tâche introuvable : ${taskId}`);
  }
}

export class TaskNotOpenError extends DomainError {
  constructor(taskId: string) {
    super(`La tâche ${taskId} n'est pas ouverte aux candidatures`);
  }
}

export class CannotApplyToOwnTaskError extends DomainError {
  constructor() {
    super('Vous ne pouvez pas postuler à votre propre tâche');
  }
}

export class AlreadyAppliedError extends DomainError {
  constructor() {
    super('Vous avez déjà postulé à cette tâche');
  }
}
