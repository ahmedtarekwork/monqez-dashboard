export type Log = {
  id: number;
  time: string;
  date: string;
  title: string;
  type: string;
  detail: string;
};
export type Alert = {
  id: number;
  title: string;
  text: string;
  time: string;
  tone: string;
};
