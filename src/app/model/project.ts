export interface IProjectHistory {
  timestamp: string;
  event: string;
  notes: string;
}

export interface IProject {
  id: number;
  name: string;
  owner: string;
  status: string;
  startDate: string;
  description: string;
  tags: string[];
  teamMembers: string[];
  progress: number;
  lastUpdated: string;
  history: IProjectHistory[];
}
