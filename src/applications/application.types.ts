export type Application = {
  id: string;
  taskId: string;
  collaboratorId: string;
  status: string;
  createdAt: Date;
};
export type NewApplication = {
  taskId: string;
  collaboratorId: string;
  message?: string 

};