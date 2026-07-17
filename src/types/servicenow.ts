export interface UserReference {
  sys_id: string;
  name: string;
}

export interface GroupReference {
  sys_id: string;
  name: string;
}

export interface SNResponse<T> {
  result: T;
}
