export type Db = {
  id: string;
  name: string;
  type: string;
  host: string;
  last: string;
};

export type Chat = {
  id: number;
  db: string;
  messages: { q: string; pending?: boolean }[];
};

export type DashboardOutletContext = {
  dbs: Db[];
  setDbs: (next: Db[]) => void;
  chat: Chat;
  setDb: (id: string) => void;
  send: (q: string) => void;
};
