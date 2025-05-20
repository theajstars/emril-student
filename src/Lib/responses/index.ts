import { FileObjectProps } from "../types";

export type PaginatedResponse<DataType> = {
  count: number;
  data: DataType;
  limit: number;
  message: string;
  page: number;
  totalRecords: number;
};
export type NonPaginatedResponse<DataType> = {
  data: DataType;
  message: string;
  status: number;
};

export type DefaultAuthResponse = {
  token: string;
};

export type CreateExaminationResponse = {
  id: string;
  adminID: string;
  title: string;
  key: string;
  items: [];
  createdAt: number;
  _id: string;
  __v: number;
};
export type CouponValidationResponse = {
  value: number;
};

export type UploadFilesResponse = {
  data: FileObjectProps[];
  message: string;
  status: number;
};
