export type Role = 'member' | 'admin';
export type Kind = 'Thất lạc' | 'Nhặt được';
export type Category =
  | 'Thẻ sinh viên'
  | 'Ví – giấy tờ'
  | 'Điện thoại'
  | 'Chìa khóa'
  | 'Khác';
export type Place = 'Tòa A2' | 'Tòa B1' | 'Tòa C3' | 'Thư viện';
export type PostStatus = 'pending' | 'approved' | 'hidden';

export interface Post {
  id: number;
  title: string;
  kind: Kind;
  category: Category;
  place: Place;
  date: string;
  description: string;
  authorEmail: string;
  status: PostStatus;
  resolved: boolean;
}

export type SearchParams = Record<string, string | string[] | undefined>;

export interface PostInput {
  title: string;
  kind: string;
  category: string;
  place: string;
  date: string;
  description: string;
  contactType: string;
  contact: string;
}

export type PostErrors = Partial<Record<keyof PostInput, string>>;

export interface PostFormState {
  errors: PostErrors;
  values: Partial<PostInput>;
  message?: string;
  ok?: boolean;
}

export type PostFormAction = (
  prev: PostFormState,
  formData: FormData,
) => Promise<PostFormState>;
